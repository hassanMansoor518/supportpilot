import mongoose from "mongoose";
import WhatsAppOrder, { IWhatsAppOrder, IOrderItem } from "@/src/model/whatsappOrder.model";
import WhatsAppProduct from "@/src/model/whatsappProduct.model";
import { IWhatsAppAgent } from "@/src/model/whatsappAgent.model";
import { NotificationService } from "./notification.service";
import User from "@/src/model/user.model";

export interface CreateOrderParams {
  agent: IWhatsAppAgent;
  customerPhone: string;
  customerName?: string;
  deliveryAddress?: string;
  items: Array<{
    name: string;
    quantity: number;
    unitPrice?: number;
  }>;
  rawCustomerInput?: string;
  metaMessageId?: string;
  notes?: string;
}

export class WhatsAppOrderService {
  /**
   * Generates a unique, friendly order number like "SP-ORD-20261020-4921"
   */
  static generateOrderNumber(): string {
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    return `SP-ORD-${dateStr}-${randomSuffix}`;
  }

  /**
   * Validates requested items against the agent's product catalog.
   */
  static async validateCartItems(
    agentId: string | mongoose.Types.ObjectId,
    requestedItems: Array<{ name: string; quantity: number }>
  ): Promise<{
    valid: boolean;
    validatedItems: IOrderItem[];
    totalAmount: number;
    currency: string;
    errors: string[];
  }> {
    const catalog = await WhatsAppProduct.find({
      agentId,
      isAvailable: true,
    });

    const validatedItems: IOrderItem[] = [];
    const errors: string[] = [];
    let totalAmount = 0;
    let currency = "USD";

    for (const item of requestedItems) {
      const qty = Math.max(1, Math.round(item.quantity || 1));
      const cleanName = item.name.trim().toLowerCase();

      // Find matching item in catalog (exact or loose substring)
      const matched = catalog.find(
        (p) =>
          p.name.toLowerCase() === cleanName ||
          p.name.toLowerCase().includes(cleanName) ||
          cleanName.includes(p.name.toLowerCase())
      );

      if (!matched) {
        errors.push(`"${item.name}" is not currently in our product catalog.`);
        continue;
      }

      if (!matched.isAvailable) {
        errors.push(`"${matched.name}" is currently out of stock.`);
        continue;
      }

      const unitPrice = matched.price;
      currency = matched.currency || "USD";
      const subtotal = unitPrice * qty;
      totalAmount += subtotal;

      validatedItems.push({
        productId: matched._id.toString(),
        name: matched.name,
        unitPrice,
        quantity: qty,
        subtotal,
      });
    }

    return {
      valid: errors.length === 0 && validatedItems.length > 0,
      validatedItems,
      totalAmount,
      currency,
      errors,
    };
  }

  /**
   * Confirms and persists an order in MongoDB, then triggers owner notification.
   * Ensures idempotency: will not create duplicates if metaMessageId already exists.
   */
  static async confirmAndSaveOrder(
    params: CreateOrderParams
  ): Promise<{ success: boolean; order?: IWhatsAppOrder; error?: string }> {
    const {
      agent,
      customerPhone,
      customerName = "Customer",
      deliveryAddress = "",
      items,
      rawCustomerInput = "",
      metaMessageId,
      notes = "",
    } = params;

    // 1. Idempotency check: if metaMessageId is provided, check if order was already recorded
    if (metaMessageId) {
      const existing = await WhatsAppOrder.findOne({ metaMessageId });
      if (existing) {
        return { success: true, order: existing };
      }
    }

    // 2. Validate items and compute true prices from the catalog
    const { valid, validatedItems, totalAmount, currency, errors } =
      await this.validateCartItems(String(agent._id), items);

    if (!valid) {
      return {
        success: false,
        error: errors.join(" ") || "Invalid order items.",
      };
    }

    // 3. Persist order in MongoDB
    let savedOrder: IWhatsAppOrder;
    try {
      const orderNumber = this.generateOrderNumber();
      savedOrder = await WhatsAppOrder.create({
        orderNumber,
        agentId: agent._id,
        ownerId: agent.ownerId,
        customerPhone,
        customerName,
        deliveryAddress,
        items: validatedItems,
        subtotal: totalAmount,
        totalAmount,
        currency,
        orderStatus: "confirmed",
        notificationStatus: "pending",
        notificationAttempts: 0,
        rawCustomerInput,
        metaMessageId,
        notes,
        confirmedAt: new Date(),
      });
    } catch (dbError: any) {
      console.error("[WhatsAppOrderService] Database persistence failed:", dbError);
      return {
        success: false,
        error: "Failed to persist order in database. Order was not completed.",
      };
    }

    // 4. Trigger owner notification ONLY after successful DB write
    try {
      let ownerEmail = agent.supportEmail;
      const ownerUser = await User.findById(agent.ownerId);
      if (ownerUser?.email) {
        ownerEmail = ownerUser.email;
      }

      // Fire notification asynchronously (non-blocking, bounded retry inside service)
      NotificationService.notifyOwnerOfNewOrder({
        order: savedOrder,
        ownerEmail,
        businessName: agent.businessName,
      }).catch((notifErr) => {
        console.error("[WhatsAppOrderService] Async notification error:", notifErr);
      });
    } catch (e: any) {
      console.error("[WhatsAppOrderService] Error launching notification:", e.message);
    }

    return {
      success: true,
      order: savedOrder,
    };
  }
}
