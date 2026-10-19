"use client";

import React, { useState, useEffect } from "react";
import {
  ShoppingBag,
  Filter,
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  Eye,
  RotateCcw,
  DollarSign,
  User,
  PhoneCall,
  Loader2,
  RefreshCw,
  X,
} from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

interface OrderItem {
  productId?: string;
  name: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

interface WhatsAppOrderData {
  _id: string;
  orderNumber: string;
  agentId: string;
  customerPhone: string;
  customerName: string;
  deliveryAddress?: string;
  items: OrderItem[];
  subtotal: number;
  totalAmount: number;
  currency: string;
  orderStatus: "pending" | "confirmed" | "preparing" | "completed" | "cancelled";
  notificationStatus: "pending" | "sent" | "failed";
  notificationError?: string;
  confirmedAt: string;
  notes?: string;
}

interface AgentOption {
  _id: string;
  agentName: string;
  businessName: string;
}

export default function WhatsAppOrdersPage() {
  const [agents, setAgents] = useState<AgentOption[]>([]);
  const [selectedAgentId, setSelectedAgentId] = useState<string>("");
  const [orders, setOrders] = useState<WhatsAppOrderData[]>([]);
  const [metrics, setMetrics] = useState({ totalOrders: 0, totalRevenue: 0, currency: "USD" });
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<WhatsAppOrderData | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  // Fetch user's agents
  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const res = await axios.get("/api/whatsapp/agents");
        if (res.data.success && res.data.data.length > 0) {
          setAgents(res.data.data);
          setSelectedAgentId(res.data.data[0]._id);
        }
      } catch (err: any) {
        toast.error("Failed to load agents");
      } finally {
        setLoading(false);
      }
    };
    fetchAgents();
  }, []);

  // Fetch orders for selected agent
  const fetchOrders = async () => {
    if (!selectedAgentId) return;
    try {
      setLoading(true);
      const res = await axios.get(
        `/api/whatsapp/agents/${selectedAgentId}/orders?status=${statusFilter}`
      );
      if (res.data.success) {
        setOrders(res.data.data.orders);
        setMetrics(res.data.data.metrics);
      }
    } catch (err: any) {
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [selectedAgentId, statusFilter]);

  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      setUpdatingStatus(true);
      const res = await axios.patch(
        `/api/whatsapp/agents/${selectedAgentId}/orders/${orderId}`,
        { orderStatus: newStatus }
      );
      if (res.data.success) {
        toast.success(`Order marked as ${newStatus}`);
        setOrders(orders.map((o) => (o._id === orderId ? res.data.data : o)));
        if (selectedOrder && selectedOrder._id === orderId) {
          setSelectedOrder(res.data.data);
        }
      }
    } catch (err: any) {
      toast.error("Failed to update status");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleRetryNotification = async (orderId: string) => {
    try {
      const res = await axios.patch(
        `/api/whatsapp/agents/${selectedAgentId}/orders/${orderId}`,
        { retryNotification: true }
      );
      if (res.data.success) {
        toast.success("Notification retried!");
        fetchOrders();
      }
    } catch {
      toast.error("Failed to trigger notification retry");
    }
  };

  const filteredOrders = orders.filter(
    (o) =>
      o.orderNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerPhone?.includes(searchQuery)
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6 font-sans">
      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            WhatsApp Orders & Sales
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Review customer orders automatically validated and captured by your WhatsApp AI agents.
          </p>
        </div>

        {agents.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Agent:</span>
            <select
              value={selectedAgentId}
              onChange={(e) => setSelectedAgentId(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-500 shadow-sm"
            >
              {agents.map((a) => (
                <option key={a._id} value={a._id}>
                  {a.agentName} ({a.businessName})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* ── Metric Cards ── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Total Orders
          </p>
          <p className="mt-2 text-2xl font-black text-slate-900">
            {metrics.totalOrders}
          </p>
        </div>

        <div className="p-4 rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Total Revenue
          </p>
          <p className="mt-2 text-2xl font-black text-emerald-600">
            {metrics.currency} {metrics.totalRevenue.toFixed(2)}
          </p>
        </div>

        <div className="p-4 rounded-2xl border border-slate-200/80 bg-white shadow-sm col-span-2 sm:col-span-1">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Auto-Notification
          </p>
          <p className="mt-2 text-xs font-semibold text-slate-700">
            Owner notified on confirmed orders
          </p>
        </div>
      </div>

      {/* ── Filters & Search ── */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200/80 shadow-sm">
        <div className="relative w-full sm:w-72">
          <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search order #, customer, phone…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto">
          {["all", "confirmed", "preparing", "completed", "cancelled"].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 text-xs font-semibold rounded-lg capitalize transition ${
                statusFilter === st
                  ? "bg-indigo-600 text-white"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* ── Orders Table ── */}
      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex justify-center p-12">
            <Loader2 size={24} className="animate-spin text-indigo-600" />
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="p-12 text-center">
            <ShoppingBag size={32} className="mx-auto text-slate-300 mb-2" />
            <p className="text-xs font-bold text-slate-700">No orders found</p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Confirmed customer orders via WhatsApp will show up here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/75 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3 px-4">Order #</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Items</th>
                  <th className="py-3 px-4">Total</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Owner Alert</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((order) => {
                  return (
                    <tr key={order._id} className="hover:bg-slate-50/60 transition">
                      <td className="py-3 px-4 font-mono font-bold text-slate-900">
                        {order.orderNumber}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-slate-800">{order.customerName}</p>
                        <p className="text-[11px] text-slate-400 font-mono">{order.customerPhone}</p>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-slate-600">
                          {order.items.map((i) => `${i.name} (x${i.quantity})`).join(", ")}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900">
                        {order.currency} {order.totalAmount.toFixed(2)}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${
                            order.orderStatus === "completed"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : order.orderStatus === "cancelled"
                              ? "bg-red-50 text-red-700 border border-red-200"
                              : "bg-indigo-50 text-indigo-700 border border-indigo-200"
                          }`}
                        >
                          {order.orderStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {order.notificationStatus === "sent" ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                            <CheckCircle2 size={12} /> Notified
                          </span>
                        ) : order.notificationStatus === "failed" ? (
                          <button
                            onClick={() => handleRetryNotification(order._id)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:underline"
                            title="Click to retry email"
                          >
                            <AlertCircle size={12} /> Retry
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                            <Clock size={12} /> Pending
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                        {new Date(order.confirmedAt).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition"
                          title="View Order Details"
                        >
                          <Eye size={13} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Order Detail Modal ── */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Order Details #{selectedOrder.orderNumber}
                </h3>
                <p className="text-xs text-slate-400">
                  Placed {new Date(selectedOrder.confirmedAt).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={18} />
              </button>
            </div>

            {/* Customer Details */}
            <div className="rounded-xl bg-slate-50 p-3.5 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Customer:</span>
                <span className="font-bold text-slate-900">{selectedOrder.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">WhatsApp Phone:</span>
                <span className="font-mono text-slate-800">{selectedOrder.customerPhone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Delivery Address:</span>
                <span className="font-medium text-slate-800 text-right max-w-[250px]">
                  {selectedOrder.deliveryAddress || "Not specified"}
                </span>
              </div>
            </div>

            {/* Line Items */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-800">Items Ordered:</p>
              <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="p-2.5 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-semibold text-slate-900">{item.name}</span>
                      <span className="text-slate-400 text-[11px] ml-2">× {item.quantity}</span>
                    </div>
                    <span className="font-bold text-slate-900">
                      {selectedOrder.currency} {item.subtotal.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between pt-2 text-xs font-bold text-slate-900">
                <span>Total Amount:</span>
                <span>{selectedOrder.currency} {selectedOrder.totalAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* Status Switcher */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <label className="block text-xs font-bold text-slate-700">
                Change Order Status:
              </label>
              <div className="grid grid-cols-4 gap-2">
                {["confirmed", "preparing", "completed", "cancelled"].map((st) => (
                  <button
                    key={st}
                    onClick={() => handleUpdateOrderStatus(selectedOrder._id, st)}
                    disabled={updatingStatus}
                    className={`py-1.5 px-2 text-[11px] font-semibold rounded-lg capitalize transition border ${
                      selectedOrder.orderStatus === st
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
