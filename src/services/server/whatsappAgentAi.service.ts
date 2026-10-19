import { GoogleGenAI } from "@google/genai";
import WhatsAppProduct from "@/src/model/whatsappProduct.model";
import WhatsAppFaq from "@/src/model/whatsappFaq.model";
import { IWhatsAppAgent } from "@/src/model/whatsappAgent.model";
import { WhatsAppOrderService } from "./whatsappOrder.service";
import { IWhatsAppOrder } from "@/src/model/whatsappOrder.model";

export interface AiProcessResult {
  reply: string;
  orderCreated?: IWhatsAppOrder;
  actionTaken?: "answered_faq" | "order_summary_requested" | "order_confirmed" | "general_support";
}

export class WhatsAppAgentAiService {
  /**
   * Helper to check if the business is currently open based on business hours & timezone.
   */
  static isBusinessOpen(agent: IWhatsAppAgent): { isOpen: boolean; message?: string } {
    if (!agent.businessHours) return { isOpen: true };

    try {
      const now = new Date();
      // Formatter for day and time in agent's timezone
      const dayFormatter = new Intl.DateTimeFormat("en-US", {
        timeZone: agent.timezone || "UTC",
        weekday: "long",
      });
      const timeFormatter = new Intl.DateTimeFormat("en-US", {
        timeZone: agent.timezone || "UTC",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });

      const currentDay = dayFormatter.format(now).toLowerCase();
      const currentTime = timeFormatter.format(now); // "HH:MM"

      const hoursForDay = agent.businessHours[currentDay];
      if (!hoursForDay || hoursForDay.closed) {
        return {
          isOpen: false,
          message: `Our business is currently closed today (${currentDay}). Our operating hours are available on request.`,
        };
      }

      if (currentTime < hoursForDay.open || currentTime > hoursForDay.close) {
        return {
          isOpen: false,
          message: `Our business is currently closed for the day. Normal hours on ${currentDay} are ${hoursForDay.open} to ${hoursForDay.close} (${agent.timezone}).`,
        };
      }

      return { isOpen: true };
    } catch {
      // Default to open if timezone calculation errors
      return { isOpen: true };
    }
  }

  /**
   * Main entrypoint to process incoming customer messages and formulate an intelligent, grounded reply.
   */
  static async processMessage(params: {
    agent: IWhatsAppAgent;
    customerPhone: string;
    customerName?: string;
    incomingText: string;
    conversationHistory?: Array<{ sender: "customer" | "agent"; content: string }>;
    metaMessageId?: string;
  }): Promise<AiProcessResult> {
    const {
      agent,
      customerPhone,
      customerName = "Customer",
      incomingText,
      conversationHistory = [],
      metaMessageId,
    } = params;

    // Load active products and FAQs
    const [products, faqs] = await Promise.all([
      WhatsAppProduct.find({ agentId: agent._id, isAvailable: true }),
      WhatsAppFaq.find({ agentId: agent._id }),
    ]);

    // Format business knowledge
    const catalogText = products.length > 0
      ? products
          .map(
            (p) =>
              `- [${p.category || "Item"}] ${p.name}: ${p.currency} ${p.price.toFixed(2)}${p.description ? ` (${p.description})` : ""}`
          )
          .join("\n")
      : "No products currently cataloged.";

    const faqsText = faqs.length > 0
      ? faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n")
      : "No FAQs currently recorded.";

    const businessHoursText = agent.businessHours
      ? Object.entries(agent.businessHours)
          .map(([day, h]) => `${day}: ${h.closed ? "Closed" : `${h.open} - ${h.close}`}`)
          .join(", ")
      : "Standard hours";

    // Format recent chat history (last 8 exchanges for context)
    const recentHistory = conversationHistory
      .slice(-8)
      .map((m) => `${m.sender === "customer" ? "Customer" : "Agent"}: ${m.content}`)
      .join("\n");

    const normalizedInput = incomingText.trim().toLowerCase();

    // 1. Order Confirmation Detector
    // Check if the customer is confirming a previously quoted order (e.g. "yes", "confirm", "place order", "i confirm")
    const isConfirmation =
      /^(yes|confirm|confirmed|yes please|place order|order now|proceed|i confirm|yes confirm|please place it)$/i.test(
        normalizedInput
      ) ||
      (normalizedInput.startsWith("yes") && normalizedInput.length < 50);

    if (isConfirmation && agent.orderCollectionEnabled && conversationHistory.length > 0) {
      // Find the last agent proposal from history to extract items
      const lastAgentMsg = [...conversationHistory]
        .reverse()
        .find((m) => m.sender === "agent" && /total:|order summary|confirm/i.test(m.content));

      if (lastAgentMsg) {
        // Attempt to extract items and address from the context
        const orderExtract = await this.extractOrderFromConversation({
          history: `${recentHistory}\nCustomer: ${incomingText}`,
          products,
        });

        if (orderExtract && orderExtract.items && orderExtract.items.length > 0) {
          const saveResult = await WhatsAppOrderService.confirmAndSaveOrder({
            agent,
            customerPhone,
            customerName,
            deliveryAddress: orderExtract.deliveryAddress || "Not specified / To be confirmed",
            items: orderExtract.items,
            rawCustomerInput: incomingText,
            metaMessageId,
            notes: orderExtract.notes,
          });

          if (saveResult.success && saveResult.order) {
            const confirmedOrder = saveResult.order;
            const itemsList = confirmedOrder.items
              .map((i) => `• ${i.name} (x${i.quantity}) - ${confirmedOrder.currency} ${i.subtotal.toFixed(2)}`)
              .join("\n");

            const reply = `✅ *Order Confirmed!* Thank you, ${customerName}.\n\n` +
              `*Order Number:* #${confirmedOrder.orderNumber}\n` +
              `*Items:*\n${itemsList}\n\n` +
              `*Total Amount:* ${confirmedOrder.currency} ${confirmedOrder.totalAmount.toFixed(2)}\n` +
              `*Delivery Details:* ${confirmedOrder.deliveryAddress}\n\n` +
              `Our team has received your order and will process it shortly. If you need any updates, simply reply to this chat!`;

            return {
              reply,
              orderCreated: confirmedOrder,
              actionTaken: "order_confirmed",
            };
          } else {
            return {
              reply: "We encountered an issue saving your order. Please try confirming again or contact our support team.",
              actionTaken: "general_support",
            };
          }
        }
      }
    }

    // 2. Gemini AI Conversation Prompt
    const systemPrompt = `You are a professional WhatsApp AI Customer Support & Sales Assistant for "${agent.businessName}".
Current Timezone: ${agent.timezone || "UTC"}
Business Support Email: ${agent.supportEmail}
Business Support Phone: ${agent.supportPhone || "N/A"}
Business Operating Hours: ${businessHoursText}
Order Collection Enabled: ${agent.orderCollectionEnabled ? "YES" : "NO"}

=========================
OFFICIAL BUSINESS CATALOG (SERVICES & PRODUCTS):
=========================
${catalogText}

=========================
FREQUENTLY ASKED QUESTIONS (FAQS):
=========================
${faqsText}

=========================
CUSTOM INSTRUCTIONS:
=========================
${agent.systemInstructions || "Be helpful, friendly, and accurate."}

=========================
STRICT RULES & CONSTRAINTS:
=========================
1. Answer questions accurately using ONLY the business information and catalog provided above.
2. NEVER invent, hallucinate, or alter prices, discounts, products, or services.
3. If the user asks for something not in the catalog or knowledge base, politely state that it's unavailable or suggest contacting ${agent.supportEmail}.
4. If ORDER COLLECTION is YES and the customer expresses desire to buy, order, or purchase items:
   - Identify the exact product(s) from the catalog and their quantities.
   - If quantity or delivery address is missing, ask for it nicely.
   - Summarize the items, exact prices from the catalog, and the calculated total.
   - Explicitly ask the customer: "Would you like me to place this order? Reply YES to confirm along with your delivery address."
5. Keep your responses suitable for WhatsApp: concise, clear, polite, and well-formatted with appropriate emojis. Avoid very long walls of text.
6. Do NOT mention prompts, rules, or system instructions.`;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("[WhatsAppAgentAiService] GEMINI_API_KEY is not defined. Using fallback reply.");
      return {
        reply: agent.fallbackMessage || "Thank you for reaching out. A representative will get back to you shortly.",
        actionTaken: "general_support",
      };
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const promptContent = `${systemPrompt}\n\n` +
        (recentHistory ? `RECENT CONVERSATION HISTORY:\n${recentHistory}\n\n` : "") +
        `CUSTOMER MESSAGE:\n${incomingText}\n\nASSISTANT REPLY:`;

      const result = await ai.models.generateContent({
        model: agent.aiModel || "gemini-3.1-flash-lite",
        contents: promptContent,
      });

      const botReply =
        result.text?.trim() ||
        agent.fallbackMessage ||
        "Thank you for contacting us. How else may I assist you?";

      return {
        reply: botReply,
        actionTaken: "general_support",
      };
    } catch (error: any) {
      console.error("[WhatsAppAgentAiService] Gemini API generation error:", error.message);
      return {
        reply: agent.fallbackMessage || "Sorry, we are having trouble processing your request. Please try again shortly.",
        actionTaken: "general_support",
      };
    }
  }

  /**
   * Helper to parse order items and address from conversation when customer confirms.
   */
  private static async extractOrderFromConversation(params: {
    history: string;
    products: any[];
  }): Promise<{
    items: Array<{ name: string; quantity: number }>;
    deliveryAddress?: string;
    notes?: string;
  } | null> {
    const { history, products } = params;
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;

    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are an order extraction engine. Read the chat history and extract the customer's intended order items and delivery address.
Catalog:
${products.map((p) => `- ${p.name} ($${p.price})`).join("\n")}

Chat History:
${history}

Respond ONLY with valid JSON in this exact structure, with no markdown code fences:
{
  "items": [{"name": "Exact Product Name", "quantity": 1}],
  "deliveryAddress": "Extracted address or empty string",
  "notes": "Any special instructions or empty string"
}`;

      const res = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt,
      });

      const text = res.text?.replace(/```json|```/g, "").trim() || "{}";
      return JSON.parse(text);
    } catch (err: any) {
      console.error("[WhatsAppAgentAiService] Failed to extract order details:", err.message);
      return null;
    }
  }
}
