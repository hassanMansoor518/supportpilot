import { NextRequest } from "next/server";
import { withAuth } from "@/src/middlewares/auth.middleware";
import { successResponse, errorResponse, notFoundResponse } from "@/src/lib/apiResponse";
import WhatsAppAgent from "@/src/model/whatsappAgent.model";
import WhatsAppConversation from "@/src/model/whatsappConversation.model";
import { WhatsAppAgentAiService } from "@/src/services/server/whatsappAgentAi.service";

// POST simulated test message for Test Your Agent screen
export const POST = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id } = resolvedParams;

    const agent = await WhatsAppAgent.findOne({ _id: id, ownerId: user.id });
    if (!agent) {
      return notFoundResponse("WhatsApp agent not found");
    }

    const body = await req.json();
    const { message, customerPhone = "+15550192834", customerName = "Test Customer", reset } = body;

    const simulatedPhone = customerPhone;

    // Optional reset simulation history
    if (reset) {
      await WhatsAppConversation.deleteOne({
        agentId: id,
        customerPhone: simulatedPhone,
        isSimulated: true,
      });
      return successResponse({ messages: [] }, "Simulation reset successfully");
    }

    if (!message?.trim()) {
      return errorResponse("Message is required", 400);
    }

    // Find or create simulated conversation
    let conv = await WhatsAppConversation.findOne({
      agentId: id,
      customerPhone: simulatedPhone,
      isSimulated: true,
    });

    if (!conv) {
      conv = new WhatsAppConversation({
        agentId: id,
        ownerId: user.id,
        customerPhone: simulatedPhone,
        customerName,
        isSimulated: true,
        messages: [],
      });
    }

    // Add customer message
    const customerMsgId = `sim_in_${Date.now()}`;
    conv.messages.push({
      id: customerMsgId,
      sender: "customer",
      type: "text",
      content: message.trim(),
      timestamp: new Date(),
      status: "delivered",
    });

    const history = conv.messages.slice(-8).map((m: any) => ({
      sender: m.sender,
      content: m.content,
    }));

    // Process through real Gemini AI agent service
    const aiResult = await WhatsAppAgentAiService.processMessage({
      agent,
      customerPhone: simulatedPhone,
      customerName,
      incomingText: message.trim(),
      conversationHistory: history,
      metaMessageId: customerMsgId,
    });

    const agentMsgId = `sim_out_${Date.now()}`;
    conv.messages.push({
      id: agentMsgId,
      sender: "agent",
      type: aiResult.orderCreated ? "order" : "text",
      content: aiResult.reply,
      timestamp: new Date(),
      status: "sent",
    });

    conv.lastMessage = aiResult.reply;
    conv.lastMessageTimestamp = new Date();
    await conv.save();

    return successResponse(
      {
        reply: aiResult.reply,
        orderCreated: aiResult.orderCreated,
        actionTaken: aiResult.actionTaken,
        conversation: conv,
      },
      "Test message processed"
    );
  } catch (error: any) {
    return errorResponse(error.message || "Failed to process test message", 500);
  }
});
