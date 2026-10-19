import { NextRequest } from "next/server";
import { withAuth } from "@/src/middlewares/auth.middleware";
import { successResponse, errorResponse, notFoundResponse } from "@/src/lib/apiResponse";
import WhatsAppAgent from "@/src/model/whatsappAgent.model";
import WhatsAppConversation from "@/src/model/whatsappConversation.model";

// GET all conversations for an agent
export const GET = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id } = resolvedParams;

    const agent = await WhatsAppAgent.findOne({ _id: id, ownerId: user.id });
    if (!agent) {
      return notFoundResponse("WhatsApp agent not found");
    }

    const conversations = await WhatsAppConversation.find({
      agentId: id,
      ownerId: user.id,
    })
      .sort({ lastMessageTimestamp: -1 })
      .select("-messages"); // Lightweight inbox list

    return successResponse(conversations, "Conversations retrieved successfully");
  } catch (error: any) {
    return errorResponse(error.message || "Failed to retrieve conversations", 500);
  }
});
