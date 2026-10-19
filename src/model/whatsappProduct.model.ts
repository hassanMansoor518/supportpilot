import mongoose, { Document, Schema } from "mongoose";

export interface IWhatsAppProduct extends Document {
  agentId: mongoose.Types.ObjectId;
  ownerId: string;
  name: string;
  description: string;
  category: string;
  price: number;
  currency: string;
  isAvailable: boolean;
  sku?: string;
  createdAt: Date;
  updatedAt: Date;
}

const whatsappProductSchema = new Schema<IWhatsAppProduct>(
  {
    agentId: {
      type: Schema.Types.ObjectId,
      ref: "WhatsAppAgent",
      required: true,
      index: true,
    },
    ownerId: { type: String, required: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    category: { type: String, default: "Products" },
    price: { type: Number, required: true, min: 0 },
    currency: { type: String, default: "USD", uppercase: true },
    isAvailable: { type: Boolean, default: true },
    sku: { type: String, default: "" },
  },
  {
    timestamps: true,
  }
);

whatsappProductSchema.index({ agentId: 1, name: 1 });
whatsappProductSchema.index({ agentId: 1, isAvailable: 1 });

const WhatsAppProduct =
  mongoose.models.WhatsAppProduct ||
  mongoose.model<IWhatsAppProduct>("WhatsAppProduct", whatsappProductSchema);

export default WhatsAppProduct;
