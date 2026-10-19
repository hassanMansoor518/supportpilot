import { NextRequest } from "next/server";
import { withAuth } from "@/src/middlewares/auth.middleware";
import { successResponse, errorResponse, notFoundResponse } from "@/src/lib/apiResponse";
import WhatsAppProduct from "@/src/model/whatsappProduct.model";

// PUT update product
export const PUT = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id, productId } = resolvedParams;

    const body = await req.json();
    delete body.ownerId;
    delete body.agentId;
    delete body._id;

    if (body.price !== undefined) {
      body.price = Number(body.price);
    }

    const updated = await WhatsAppProduct.findOneAndUpdate(
      { _id: productId, agentId: id, ownerId: user.id },
      { $set: body },
      { new: true }
    );

    if (!updated) {
      return notFoundResponse("Product not found");
    }

    return successResponse(updated, "Product updated successfully");
  } catch (error: any) {
    return errorResponse(error.message || "Failed to update product", 500);
  }
});

// DELETE remove product
export const DELETE = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id, productId } = resolvedParams;

    const deleted = await WhatsAppProduct.findOneAndDelete({
      _id: productId,
      agentId: id,
      ownerId: user.id,
    });

    if (!deleted) {
      return notFoundResponse("Product not found");
    }

    return successResponse(null, "Product deleted successfully");
  } catch (error: any) {
    return errorResponse(error.message || "Failed to delete product", 500);
  }
});
