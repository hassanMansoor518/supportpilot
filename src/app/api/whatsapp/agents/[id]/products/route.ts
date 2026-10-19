import { NextRequest } from "next/server";
import { withAuth } from "@/src/middlewares/auth.middleware";
import { successResponse, errorResponse, notFoundResponse } from "@/src/lib/apiResponse";
import WhatsAppAgent from "@/src/model/whatsappAgent.model";
import WhatsAppProduct from "@/src/model/whatsappProduct.model";

// GET all products for agent
export const GET = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id } = resolvedParams;

    // Verify agent ownership
    const agent = await WhatsAppAgent.findOne({ _id: id, ownerId: user.id });
    if (!agent) {
      return notFoundResponse("WhatsApp agent not found");
    }

    const products = await WhatsAppProduct.find({ agentId: id }).sort({
      createdAt: -1,
    });

    return successResponse(products, "Products retrieved successfully");
  } catch (error: any) {
    return errorResponse(error.message || "Failed to retrieve products", 500);
  }
});

// POST add a product to agent catalog
export const POST = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id } = resolvedParams;

    // Verify agent ownership
    const agent = await WhatsAppAgent.findOne({ _id: id, ownerId: user.id });
    if (!agent) {
      return notFoundResponse("WhatsApp agent not found");
    }

    const body = await req.json();
    const { name, description, category, price, currency, isAvailable, sku } =
      body;

    if (!name?.trim()) {
      return errorResponse("Product name is required", 400);
    }
    if (price === undefined || isNaN(Number(price)) || Number(price) < 0) {
      return errorResponse("Valid price is required", 400);
    }

    const product = new WhatsAppProduct({
      agentId: agent._id,
      ownerId: user.id,
      name: name.trim(),
      description: description || "",
      category: category || "Products",
      price: Number(price),
      currency: currency || "USD",
      isAvailable: isAvailable !== undefined ? isAvailable : true,
      sku: sku || "",
    });

    await product.save();

    return successResponse(product, "Product added successfully", 201);
  } catch (error: any) {
    return errorResponse(error.message || "Failed to add product", 500);
  }
});
