import { NextRequest } from "next/server";
import { withAuth } from "@/src/middlewares/auth.middleware";
import { successResponse, errorResponse, notFoundResponse } from "@/src/lib/apiResponse";
import WhatsAppAgent from "@/src/model/whatsappAgent.model";
import WhatsAppOrder from "@/src/model/whatsappOrder.model";

// GET all orders for agent
export const GET = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id } = resolvedParams;

    const agent = await WhatsAppAgent.findOne({ _id: id, ownerId: user.id });
    if (!agent) {
      return notFoundResponse("WhatsApp agent not found");
    }

    const url = new URL(req.url);
    const status = url.searchParams.get("status");

    const query: Record<string, any> = {
      agentId: id,
      ownerId: user.id,
    };

    if (status && status !== "all") {
      query.orderStatus = status;
    }

    const [orders, totalCount, totalRevenueResult] = await Promise.all([
      WhatsAppOrder.find(query).sort({ confirmedAt: -1 }),
      WhatsAppOrder.countDocuments({ agentId: id, ownerId: user.id }),
      WhatsAppOrder.aggregate([
        { $match: { agentId: agent._id, ownerId: user.id } },
        { $group: { _id: null, total: { $sum: "$totalAmount" } } },
      ]),
    ]);

    const totalRevenue = totalRevenueResult[0]?.total || 0;

    return successResponse(
      {
        orders,
        metrics: {
          totalOrders: totalCount,
          totalRevenue,
          currency: orders[0]?.currency || "USD",
        },
      },
      "Orders retrieved successfully"
    );
  } catch (error: any) {
    return errorResponse(error.message || "Failed to retrieve orders", 500);
  }
});
