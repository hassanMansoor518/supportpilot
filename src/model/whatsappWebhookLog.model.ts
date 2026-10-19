import mongoose, { Document, Schema } from "mongoose";

export interface IWhatsAppWebhookLog extends Document {
  messageId: string;
  phoneNumberId: string;
  senderPhone: string;
  processedAt: Date;
  status: "processed" | "ignored" | "failed";
}

const whatsappWebhookLogSchema = new Schema<IWhatsAppWebhookLog>(
  {
    messageId: { type: String, required: true, unique: true, index: true },
    phoneNumberId: { type: String, required: true },
    senderPhone: { type: String, required: true },
    processedAt: { type: Date, default: Date.now, expires: 86400 * 7 }, // TTL index auto-cleanup after 7 days
    status: {
      type: String,
      enum: ["processed", "ignored", "failed"],
      default: "processed",
    },
  },
  {
    timestamps: true,
  }
);

const WhatsAppWebhookLog =
  mongoose.models.WhatsAppWebhookLog ||
  mongoose.model<IWhatsAppWebhookLog>(
    "WhatsAppWebhookLog",
    whatsappWebhookLogSchema
  );

export default WhatsAppWebhookLog;
