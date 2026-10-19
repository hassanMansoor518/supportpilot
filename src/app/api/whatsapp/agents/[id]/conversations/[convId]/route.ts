import { NextRequest } from "next/server";
import { withAuth } from "@/src/middlewares/auth.middleware";
import { successResponse, errorResponse, notFoundResponse } from "@/src/lib/apiResponse";
import WhatsAppAgent from "@/src/model/whatsappAgent.model";
import WhatsAppConversation from "@/src/model/whatsappConversation.model";
import { WhatsAppService } from "@/src/services/server/whatsapp.service";

// GET full conversation and message history
export const GET = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id, convId } = resolvedParams;

    const conversation = await WhatsAppConversation.findOne({
      _id: convId,
      agentId: id,
      ownerId: user.id,
    });

    if (!conversation) {
      return notFoundResponse("Conversation not found");
    }

    // Reset unread count
    if (conversation.unreadCount > 0) {
      conversation.unreadCount = 0;
      await conversation.save();
    }

    return successResponse(conversation, "Conversation retrieved");
  } catch (error: any) {
    return errorResponse(error.message || "Failed to retrieve conversation", 500);
  }
});

// POST send a manual message to the customer from the dashboard
export const POST = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id, convId } = resolvedParams;

    const agent = await WhatsAppAgent.findOne({ _id: id, ownerId: user.id });
    if (!agent) {
      return notFoundResponse("WhatsApp agent not found");
    }

    const conversation = await WhatsAppConversation.findOne({
      _id: convId,
      agentId: id,
      ownerId: user.id,
    });

    if (!conversation) {
      return notFoundResponse("Conversation not found");
    }

    const body = await req.json();
    const { message } = body;

    if (!message?.trim()) {
      return errorResponse("Message text is required", 400);
    }

    let outboundId = `manual_${Date.now()}`;

    // If connected to Meta Cloud API and not simulated, send via WhatsApp
    if (agent.phoneNumberId && !conversation.isSimulated) {
      try {
        const sendRes = await WhatsAppService.sendTextMessage({
          phoneNumberId: agent.phoneNumberId,
          to: conversation.customerPhone,
          text: message.trim(),
          accessToken: agent.accessToken,
        });
        if (sendRes?.messages?.[0]?.id) {
          outboundId = sendRes.messages[0].id;
        }
      } catch (sendErr: any) {
        console.error("[Manual Message] WhatsApp dispatch error:", sendErr.message);
        return errorResponse(`WhatsApp dispatch failed: ${sendErr.message}`, 502);
      }
    }

    // Append to conversation
    conversation.messages.push({
      id: outboundId,
      sender: "agent",
      type: "text",
      content: message.trim(),
      timestamp: new Date(),
      status: "sent",
    });

    conversation.lastMessage = message.trim();
    conversation.lastMessageTimestamp = new Date();
    await conversation.save();

    return successResponse(conversation, "Message sent successfully");
  } catch (error: any) {
    return errorResponse(error.message || "Failed to send message", 500);
  }
});
