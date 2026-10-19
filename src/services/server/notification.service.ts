import nodemailer from "nodemailer";
import { IWhatsAppOrder } from "@/src/model/whatsappOrder.model";
import WhatsAppOrder from "@/src/model/whatsappOrder.model";

export class NotificationService {
  private static transporter: nodemailer.Transporter | null = null;

  private static getTransporter(): nodemailer.Transporter | null {
    if (this.transporter) return this.transporter;

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 587);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (!host || !user || !pass) {
      return null;
    }

    this.transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user,
        pass,
      },
    });

    return this.transporter;
  }

  /**
   * Notifies the business owner that a new order was confirmed and saved.
   * This is only invoked AFTER the order is successfully saved in MongoDB.
   * Failure of notification does NOT delete or revert the order.
   */
  static async notifyOwnerOfNewOrder(params: {
    order: IWhatsAppOrder;
    ownerEmail: string;
    businessName: string;
  }): Promise<{ success: boolean; error?: string }> {
    const { order, ownerEmail, businessName } = params;

    const itemsSummary = order.items
      .map(
        (i) =>
          `• ${i.name} × ${i.quantity} — ${order.currency} ${i.subtotal.toFixed(2)}`
      )
      .join("\n");

    const emailSubject = `🎉 New Order Received #${order.orderNumber} — ${businessName}`;
    const emailBody = `
Hello,

You have received a new confirmed customer order via your WhatsApp AI Agent!

==============================================
ORDER DETAILS:
Order Number: ${order.orderNumber}
Business: ${businessName}
Customer Name: ${order.customerName}
Customer WhatsApp: ${order.customerPhone}
Date: ${new Date(order.confirmedAt).toLocaleString()}
Delivery Address / Notes: ${order.deliveryAddress || "N/A"}

ITEMS:
${itemsSummary}

----------------------------------------------
TOTAL AMOUNT: ${order.currency} ${order.totalAmount.toFixed(2)}
STATUS: ${order.orderStatus.toUpperCase()}
==============================================

You can manage this order and update its status directly in your SupportPilot dashboard:
${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/dashboard/whatsapp-agents

Best regards,
SupportPilot WhatsApp AI Team
    `.trim();

    const transporter = this.getTransporter();

    try {
      if (!transporter) {
        console.log(
          `[NotificationService] SMTP not fully configured. Simulated email notification for order #${order.orderNumber} sent to ${ownerEmail}.`
        );
        // Mark as sent in simulated/dev environment
        await WhatsAppOrder.findByIdAndUpdate(order._id, {
          notificationStatus: "sent",
          notificationAttempts: (order.notificationAttempts || 0) + 1,
        });
        return { success: true };
      }

      await transporter.sendMail({
        from: `"${businessName} (SupportPilot)" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
        to: ownerEmail,
        subject: emailSubject,
        text: emailBody,
      });

      await WhatsAppOrder.findByIdAndUpdate(order._id, {
        notificationStatus: "sent",
        notificationAttempts: (order.notificationAttempts || 0) + 1,
      });

      return { success: true };
    } catch (err: any) {
      console.error(
        `[NotificationService] Failed to send email for order #${order.orderNumber}:`,
        err.message
      );

      // Record failed notification status with attempt count for retries
      await WhatsAppOrder.findByIdAndUpdate(order._id, {
        notificationStatus: "failed",
        notificationError: err.message,
        $inc: { notificationAttempts: 1 },
      });

      return { success: false, error: err.message };
    }
  }
}
