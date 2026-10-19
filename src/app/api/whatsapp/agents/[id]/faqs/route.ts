import { NextRequest } from "next/server";
import { withAuth } from "@/src/middlewares/auth.middleware";
import { successResponse, errorResponse, notFoundResponse } from "@/src/lib/apiResponse";
import WhatsAppAgent from "@/src/model/whatsappAgent.model";
import WhatsAppFaq from "@/src/model/whatsappFaq.model";

// GET all FAQs for an agent
export const GET = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id } = resolvedParams;

    const agent = await WhatsAppAgent.findOne({ _id: id, ownerId: user.id });
    if (!agent) {
      return notFoundResponse("WhatsApp agent not found");
    }

    const faqs = await WhatsAppFaq.find({ agentId: id }).sort({ createdAt: -1 });

    return successResponse(faqs, "FAQs retrieved successfully");
  } catch (error: any) {
    return errorResponse(error.message || "Failed to retrieve FAQs", 500);
  }
});

// POST add a new FAQ
export const POST = withAuth(async (req: NextRequest, { user, params }) => {
  try {
    const resolvedParams = await params;
    const { id } = resolvedParams;

    const agent = await WhatsAppAgent.findOne({ _id: id, ownerId: user.id });
    if (!agent) {
      return notFoundResponse("WhatsApp agent not found");
    }

    const body = await req.json();
    const { question, answer, category } = body;

    if (!question?.trim() || !answer?.trim()) {
      return errorResponse("Question and answer are required", 400);
    }

    const faq = new WhatsAppFaq({
      agentId: agent._id,
      ownerId: user.id,
      question: question.trim(),
      answer: answer.trim(),
      category: category || "General",
    });

    await faq.save();

    return successResponse(faq, "FAQ created successfully", 201);
  } catch (error: any) {
    return errorResponse(error.message || "Failed to create FAQ", 500);
  }
});
