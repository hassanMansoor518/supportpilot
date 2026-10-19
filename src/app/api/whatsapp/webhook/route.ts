import { NextRequest, NextResponse } from "next/server";
import connectDb from "@/src/lib/db";
import WhatsAppAgent from "@/src/model/whatsappAgent.model";
import WhatsAppConversation from "@/src/model/whatsappConversation.model";
import WhatsAppWebhookLog from "@/src/model/whatsappWebhookLog.model";
import { WhatsAppService } from "@/src/services/server/whatsapp.service";
import { WhatsAppAgentAiService } from "@/src/services/server/whatsappAgentAi.service";

/**
 * Meta Webhook Verification Handler (GET)
 * Meta calls this when you configure your webhook URL in the App Dashboard.
 */
export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");

  const expectedToken =
    process.env.META_WEBHOOK_VERIFY_TOKEN ||
    process.env.WHATSAPP_VERIFY_TOKEN ||
    "supportpilot_verify_token_2026";

  if (mode === "subscribe" && token === expectedToken) {
    console.log("[WhatsApp Webhook] Verification successful.");
    return new NextResponse(challenge, {
      status: 200,
      headers: { "Content-Type": "text/plain" },
    });
  }

  // Also check if any agent configured a custom webhook secret
  if (mode === "subscribe" && token) {
    try {
      await connectDb();
      const customAgent = await WhatsAppAgent.findOne({ webhookSecret: token });
      if (customAgent) {
        console.log(
          `[WhatsApp Webhook] Verification successful for custom agent ${customAgent.agentName}.`
        );
        return new NextResponse(challenge, {
          status: 200,
          headers: { "Content-Type": "text/plain" },
        });
      }
    } catch (err) {
      console.error("[WhatsApp Webhook] Custom secret check error:", err);
    }
  }

  console.warn("[WhatsApp Webhook] Verification failed with token:", token);
  return new NextResponse("Forbidden", { status: 403 });
}

/**
 * Meta Incoming Event & Message Handler (POST)
 * Receives messages, deliveries, and status updates from Meta WhatsApp Cloud API.
 */
export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-hub-signature-256");

    // Verify webhook signature if META_APP_SECRET is configured
    const appSecret = process.env.META_APP_SECRET;
    if (appSecret) {
      const isValid = WhatsAppService.verifyWebhookSignature(
        rawBody,
        signature,
        appSecret
      );
      if (!isValid) {
        console.warn("[WhatsApp Webhook] Invalid x-hub-signature-256 signature.");
        return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
      }
    }

    const payload = JSON.parse(rawBody || "{}");

    // Confirm it's a WhatsApp webhook
    if (payload.object !== "whatsapp_business_account" || !payload.entry) {
      return NextResponse.json({ status: "ignored" }, { status: 200 });
    }

    await connectDb();

    // Iterate through Meta entries
    for (const entry of payload.entry) {
      for (const change of entry.changes || []) {
        if (change.field !== "messages" || !change.value) continue;

        const value = change.value;
        const metadata = value.metadata || {};
        const phoneNumberId = metadata.phone_number_id;

        // 1. Handle Message Status Updates (sent, delivered, read, failed)
        if (value.statuses && value.statuses.length > 0) {
          for (const statusObj of value.statuses) {
            const messageId = statusObj.id;
            const newStatus = statusObj.status; // "delivered", "read", "sent", "failed"
            await WhatsAppConversation.updateOne(
              { "messages.id": messageId },
              { $set: { "messages.$.status": newStatus } }
            );
          }
        }

        // 2. Handle Incoming Customer Messages
        if (value.messages && value.messages.length > 0) {
          // Identify the corresponding WhatsApp Agent in SupportPilot
          const agent = await WhatsAppAgent.findOne({
            $or: [
              { phoneNumberId: phoneNumberId },
              { wabaId: entry.id },
            ],
          });

          if (!agent) {
            console.warn(
              `[WhatsApp Webhook] No agent found registered for phoneNumberId: ${phoneNumberId}`
            );
            continue;
          }

          if (agent.status === "inactive") {
            console.log(`[WhatsApp Webhook] Agent ${agent.agentName} is inactive.`);
            continue;
          }

          const contacts = value.contacts || [];
          const contactMap = new Map<string, string>();
          contacts.forEach((c: any) => {
            contactMap.set(c.wa_id, c.profile?.name || "Customer");
          });

          for (const msg of value.messages) {
            const messageId = msg.id;
            const senderPhone = msg.from;
            const customerName = contactMap.get(senderPhone) || "Customer";
            const textContent =
              msg.text?.body ||
              (msg.type === "interactive" && msg.interactive?.button_reply?.title) ||
              "";

            if (!textContent) continue;

            // Idempotency check: don't process if already handled
            const existingLog = await WhatsAppWebhookLog.findOne({ messageId });
            if (existingLog) {
              console.log(
                `[WhatsApp Webhook] Duplicate message ${messageId} ignored.`
              );
              continue;
            }

            // Record log to prevent duplicates
            await WhatsAppWebhookLog.create({
              messageId,
              phoneNumberId,
              senderPhone,
              status: "processed",
            });

            // Mark message as read on WhatsApp
            WhatsAppService.markMessageAsRead({
              phoneNumberId,
              messageId,
              accessToken: agent.accessToken,
            });

            // Find or create Conversation
            let conversation = await WhatsAppConversation.findOne({
              agentId: agent._id,
              customerPhone: senderPhone,
            });

            if (!conversation) {
              conversation = new WhatsAppConversation({
                agentId: agent._id,
                ownerId: agent.ownerId,
                customerPhone: senderPhone,
                customerName,
                messages: [],
                status: "open",
              });
            } else if (customerName && conversation.customerName === "Customer") {
              conversation.customerName = customerName;
            }

            // Append incoming user message
            conversation.messages.push({
              id: messageId,
              sender: "customer",
              type: "text",
              content: textContent,
              timestamp: new Date(),
              status: "delivered",
            });

            // Form history for Gemini AI context
            const history = conversation.messages.slice(-10).map((m: any) => ({
              sender: m.sender,
              content: m.content,
            }));

            // Call Gemini AI
            const aiResult = await WhatsAppAgentAiService.processMessage({
              agent,
              customerPhone: senderPhone,
              customerName,
              incomingText: textContent,
              conversationHistory: history,
              metaMessageId: messageId,
            });

            const botReplyText = aiResult.reply;

            // Send Outgoing WhatsApp Reply via Meta Cloud API
            const outboundRes = await WhatsAppService.sendTextMessage({
              phoneNumberId,
              to: senderPhone,
              text: botReplyText,
              accessToken: agent.accessToken,
            });

            const outboundId =
              outboundRes?.messages?.[0]?.id ||
              `sp_out_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

            // Append outgoing bot message to conversation
            conversation.messages.push({
              id: outboundId,
              sender: "agent",
              type: aiResult.orderCreated ? "order" : "text",
              content: botReplyText,
              timestamp: new Date(),
              status: "sent",
            });

            conversation.lastMessage = botReplyText;
            conversation.lastMessageTimestamp = new Date();
            if (aiResult.orderCreated) {
              conversation.status = "pending_order";
            }

            await conversation.save();
          }
        }
      }
    }

    return NextResponse.json({ status: "success" }, { status: 200 });
  } catch (error: any) {
    console.error("[WhatsApp Webhook] Handler error:", error);
    // Return 200 so Meta does not relentlessly retry broken payloads
    return NextResponse.json({ status: "error", message: error.message }, { status: 200 });
  }
}
