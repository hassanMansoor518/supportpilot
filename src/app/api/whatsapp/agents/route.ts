import { NextRequest } from "next/server";
import { withAuth } from "@/src/middlewares/auth.middleware";
import { successResponse, errorResponse } from "@/src/lib/apiResponse";
import WhatsAppAgent from "@/src/model/whatsappAgent.model";
import WhatsAppConversation from "@/src/model/whatsappConversation.model";
import WhatsAppOrder from "@/src/model/whatsappOrder.model";

// GET all WhatsApp Agents for authenticated user
export const GET = withAuth(async (req: NextRequest, { user }) => {
  try {
    const agents = await WhatsAppAgent.find({ ownerId: user.id }).sort({
      createdAt: -1,
    });

    // Enforce tenant isolation and attach counts
    const enriched = await Promise.all(
      agents.map(async (agent) => {
        const [conversationCount, orderCount] = await Promise.all([
          WhatsAppConversation.countDocuments({ agentId: agent._id }),
          WhatsAppOrder.countDocuments({ agentId: agent._id }),
        ]);

        return {
          ...agent.toObject(),
          conversationCount,
          orderCount,
        };
      })
    );

    return successResponse(enriched, "WhatsApp agents retrieved successfully");
  } catch (error: any) {
    return errorResponse(error.message || "Failed to retrieve agents", 500);
  }
});

// POST create a new WhatsApp Agent
export const POST = withAuth(async (req: NextRequest, { user }) => {
  try {
    const body = await req.json();
    const {
      agentName,
      description,
      businessName,
      supportEmail,
      supportPhone,
      industry,
      timezone,
      businessHours,
      greetingMessage,
      fallbackMessage,
      systemInstructions,
      aiModel,
      temperature,
      orderCollectionEnabled,
      phoneNumber,
      phoneNumberId,
      wabaId,
      accessToken,
      webhookSecret,
      status,
    } = body;

    if (!agentName?.trim()) {
      return errorResponse("Agent name is required", 400);
    }
    if (!businessName?.trim()) {
      return errorResponse("Business name is required", 400);
    }
    if (!supportEmail?.trim()) {
      return errorResponse("Support email is required", 400);
    }

    const newAgent = new WhatsAppAgent({
      ownerId: user.id,
      agentName: agentName.trim(),
      description: description || "",
      businessName: businessName.trim(),
      supportEmail: supportEmail.trim(),
      supportPhone: supportPhone || "",
      industry: industry || "General Business",
      timezone: timezone || "UTC",
      businessHours: businessHours || undefined,
      greetingMessage:
        greetingMessage ||
        "Hello! Welcome to our WhatsApp service. How can we assist you today?",
      fallbackMessage:
        fallbackMessage ||
        "I'm sorry, I couldn't find that information. A member of our team will get back to you shortly.",
      systemInstructions:
        systemInstructions ||
        "Be polite, helpful, and concise. Only recommend products and prices from the business catalog.",
      aiModel: aiModel || "gemini-3.1-flash-lite",
      temperature: temperature !== undefined ? temperature : 0.3,
      orderCollectionEnabled:
        orderCollectionEnabled !== undefined ? orderCollectionEnabled : true,
      phoneNumber: phoneNumber || "",
      phoneNumberId: phoneNumberId || "",
      wabaId: wabaId || "",
      accessToken: accessToken || "",
      webhookSecret:
        webhookSecret ||
        `sp_wh_${Math.random().toString(36).substring(2, 12)}`,
      connectionStatus: phoneNumberId ? "connected" : "disconnected",
      status: status || "draft",
    });

    await newAgent.save();

    return successResponse(newAgent, "WhatsApp agent created successfully", 201);
  } catch (error: any) {
    return errorResponse(error.message || "Failed to create WhatsApp agent", 500);
  }
});
