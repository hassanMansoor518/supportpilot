import { NextRequest } from "next/server";
import { withAuth } from "@/src/middlewares/auth.middleware";
import { successResponse, errorResponse, notFoundResponse } from "@/src/lib/apiResponse";
import WhatsAppOrder from "@/src/model/whatsappOrder.model";
import WhatsAppAgent from "@/src/model/whatsappAgent.model";
import { NotificationService } from "@/src/services/server/notification.service";

// PATCH update order status or retry notification
export const PATCH = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id, orderId } = resolvedParams;

    const body = await req.json();
    const { orderStatus, retryNotification, notes } = body;

    const order = await WhatsAppOrder.findOne({
      _id: orderId,
      agentId: id,
      ownerId: user.id,
    });

    if (!order) {
      return notFoundResponse("Order not found");
    }

    if (orderStatus) {
      order.orderStatus = orderStatus;
    }
    if (notes !== undefined) {
      order.notes = notes;
    }

    // Explicit notification retry request
    if (retryNotification) {
      const agent = await WhatsAppAgent.findById(id);
      if (agent) {
        await NotificationService.notifyOwnerOfNewOrder({
          order,
          ownerEmail: agent.supportEmail,
          businessName: agent.businessName,
        });
      }
    }

    await order.save();

    return successResponse(order, "Order updated successfully");
  } catch (error: any) {
    return errorResponse(error.message || "Failed to update order", 500);
  }
});
