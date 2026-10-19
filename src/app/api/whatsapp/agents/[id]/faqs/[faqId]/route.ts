import { NextRequest } from "next/server";
import { withAuth } from "@/src/middlewares/auth.middleware";
import { successResponse, errorResponse, notFoundResponse } from "@/src/lib/apiResponse";
import WhatsAppFaq from "@/src/model/whatsappFaq.model";

// PUT update FAQ
export const PUT = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id, faqId } = resolvedParams;

    const body = await req.json();
    delete body.ownerId;
    delete body.agentId;
    delete body._id;

    const updated = await WhatsAppFaq.findOneAndUpdate(
      { _id: faqId, agentId: id, ownerId: user.id },
      { $set: body },
      { new: true }
    );

    if (!updated) {
      return notFoundResponse("FAQ not found");
    }

    return successResponse(updated, "FAQ updated successfully");
  } catch (error: any) {
    return errorResponse(error.message || "Failed to update FAQ", 500);
  }
});

// DELETE remove FAQ
export const DELETE = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id, faqId } = resolvedParams;

    const deleted = await WhatsAppFaq.findOneAndDelete({
      _id: faqId,
      agentId: id,
      ownerId: user.id,
    });

    if (!deleted) {
      return notFoundResponse("FAQ not found");
    }

    return successResponse(null, "FAQ deleted successfully");
  } catch (error: any) {
    return errorResponse(error.message || "Failed to delete FAQ", 500);
  }
});
