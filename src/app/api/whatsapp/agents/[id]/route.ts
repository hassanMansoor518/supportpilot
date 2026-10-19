import { NextRequest } from "next/server";
import { withAuth } from "@/src/middlewares/auth.middleware";
import { successResponse, errorResponse, notFoundResponse } from "@/src/lib/apiResponse";
import WhatsAppAgent from "@/src/model/whatsappAgent.model";
import WhatsAppProduct from "@/src/model/whatsappProduct.model";
import WhatsAppFaq from "@/src/model/whatsappFaq.model";
import WhatsAppConversation from "@/src/model/whatsappConversation.model";
import WhatsAppOrder from "@/src/model/whatsappOrder.model";

// GET agent by ID
export const GET = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id } = resolvedParams;

    const agent = await WhatsAppAgent.findOne({ _id: id, ownerId: user.id });
    if (!agent) {
      return notFoundResponse("WhatsApp agent not found");
    }

    const [productCount, faqCount, conversationCount, orderCount] =
      await Promise.all([
        WhatsAppProduct.countDocuments({ agentId: agent._id }),
        WhatsAppFaq.countDocuments({ agentId: agent._id }),
        WhatsAppConversation.countDocuments({ agentId: agent._id }),
        WhatsAppOrder.countDocuments({ agentId: agent._id }),
      ]);

    return successResponse(
      {
        ...agent.toObject(),
        productCount,
        faqCount,
        conversationCount,
        orderCount,
      },
      "WhatsApp agent retrieved"
    );
  } catch (error: any) {
    return errorResponse(error.message || "Failed to retrieve agent", 500);
  }
});

// PUT update agent by ID
export const PUT = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id } = resolvedParams;
    const body = await req.json();

    // Prevent overwriting ownerId
    delete body.ownerId;
    delete body._id;

    if (body.phoneNumberId) {
      body.connectionStatus = "connected";
      body.lastConnectedAt = new Date();
    }

    const updated = await WhatsAppAgent.findOneAndUpdate(
      { _id: id, ownerId: user.id },
      { $set: body },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return notFoundResponse("WhatsApp agent not found");
    }

    return successResponse(updated, "WhatsApp agent updated successfully");
  } catch (error: any) {
    return errorResponse(error.message || "Failed to update agent", 500);
  }
});

// DELETE agent by ID
export const DELETE = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id } = resolvedParams;

    const agent = await WhatsAppAgent.findOneAndDelete({
      _id: id,
      ownerId: user.id,
    });

    if (!agent) {
      return notFoundResponse("WhatsApp agent not found");
    }

    // Cascade delete associated data for this agent
    await Promise.all([
      WhatsAppProduct.deleteMany({ agentId: id }),
      WhatsAppFaq.deleteMany({ agentId: id }),
      WhatsAppConversation.deleteMany({ agentId: id }),
      WhatsAppOrder.deleteMany({ agentId: id }),
    ]);

    return successResponse(null, "WhatsApp agent and associated data deleted");
  } catch (error: any) {
    return errorResponse(error.message || "Failed to delete agent", 500);
  }
});
