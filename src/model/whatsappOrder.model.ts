import mongoose, { Document, Schema } from "mongoose";

export interface IOrderItem {
  productId?: string;
  name: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

export interface IWhatsAppOrder extends Document {
  orderNumber: string;
  agentId: mongoose.Types.ObjectId;
  ownerId: string;
  customerPhone: string;
  customerName: string;
  deliveryAddress?: string;
  items: IOrderItem[];
  subtotal: number;
  totalAmount: number;
  currency: string;
  orderStatus: "pending" | "confirmed" | "preparing" | "completed" | "cancelled";
  notificationStatus: "pending" | "sent" | "failed";
  notificationError?: string;
  notificationAttempts: number;
  rawCustomerInput?: string;
  metaMessageId?: string;
  notes?: string;
  confirmedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const orderItemSchema = new Schema<IOrderItem>(
  {
    productId: { type: String, default: "" },
    name: { type: String, required: true },
    unitPrice: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
    subtotal: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const whatsappOrderSchema = new Schema<IWhatsAppOrder>(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    agentId: {
      type: Schema.Types.ObjectId,
      ref: "WhatsAppAgent",
      required: true,
      index: true,
    },
    ownerId: { type: String, required: true, index: true },
    customerPhone: { type: String, required: true, index: true },
    customerName: { type: String, default: "Customer" },
    deliveryAddress: { type: String, default: "" },
    items: { type: [orderItemSchema], required: true },
    subtotal: { type: Number, required: true, min: 0 },
    totalAmount: { type: Number, required: true, min: 0 },
    currency: { type: String, default: "USD", uppercase: true },
    orderStatus: {
      type: String,
      enum: ["pending", "confirmed", "preparing", "completed", "cancelled"],
      default: "confirmed",
    },
    notificationStatus: {
      type: String,
      enum: ["pending", "sent", "failed"],
      default: "pending",
    },
    notificationError: { type: String, default: "" },
    notificationAttempts: { type: Number, default: 0 },
    rawCustomerInput: { type: String, default: "" },
    metaMessageId: { type: String, index: true, sparse: true },
    notes: { type: String, default: "" },
    confirmedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

whatsappOrderSchema.index({ agentId: 1, createdAt: -1 });
whatsappOrderSchema.index({ ownerId: 1, createdAt: -1 });

const WhatsAppOrder =
  mongoose.models.WhatsAppOrder ||
  mongoose.model<IWhatsAppOrder>("WhatsAppOrder", whatsappOrderSchema);

export default WhatsAppOrder;
