"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  MessageCircle,
  Plus,
  Settings2,
  Trash2,
  Loader2,
  Sparkles,
  PhoneCall,
  CheckCircle2,
  AlertCircle,
  ShoppingBag,
  ExternalLink,
  ChevronRight,
  RefreshCw,
  Clock,
  PlayCircle,
  MessagesSquare,
} from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

interface WhatsAppAgentItem {
  _id: string;
  agentName: string;
  businessName: string;
  supportEmail: string;
  phoneNumber?: string;
  phoneNumberId?: string;
  connectionStatus: "disconnected" | "connecting" | "connected" | "error";
  status: "active" | "inactive" | "draft";
  orderCollectionEnabled: boolean;
  conversationCount: number;
  orderCount: number;
  createdAt: string;
}

export default function WhatsAppAgentsPage() {
  const [agents, setAgents] = useState<WhatsAppAgentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAgents = async () => {
    try {
      const res = await axios.get("/api/whatsapp/agents");
      if (res.data.success) {
        setAgents(res.data.data);
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to load agents");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  const handleToggleStatus = async (agent: WhatsAppAgentItem) => {
    const newStatus = agent.status === "active" ? "inactive" : "active";
    try {
      await axios.put(`/api/whatsapp/agents/${agent._id}`, { status: newStatus });
      toast.success(`Agent marked as ${newStatus}`);
      fetchAgents();
    } catch {
      toast.error("Failed to update agent status");
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"? All associated products, FAQs, conversations, and orders will be removed.`)) {
      return;
    }
    try {
      await axios.delete(`/api/whatsapp/agents/${id}`);
      toast.success("Agent deleted successfully");
      fetchAgents();
    } catch {
      toast.error("Failed to delete agent");
    }
  };

  const totalConversations = agents.reduce((acc, a) => acc + (a.conversationCount || 0), 0);
  const totalOrders = agents.reduce((acc, a) => acc + (a.orderCount || 0), 0);
  const connectedCount = agents.filter((a) => a.connectionStatus === "connected").length;

  if (loading) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
        <div className="h-14 w-14 rounded-2xl bg-indigo-50 flex items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
        </div>
        <p className="text-sm font-medium text-slate-500 animate-pulse">
          Loading your WhatsApp AI Fleet…
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 font-sans">
      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-emerald-700">
            <MessageCircle size={12} />
            Official Meta Cloud API
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            WhatsApp AI Agents
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Automate customer support, product catalogs, and order capture on WhatsApp Business.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setRefreshing(true);
              fetchAgents();
            }}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition"
            title="Refresh"
          >
            <RefreshCw size={13} className={refreshing ? "animate-spin" : ""} />
            Sync
          </button>
          <Link
            href="/dashboard/whatsapp-agents/create"
            className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition-all hover:-translate-y-0.5 hover:bg-indigo-700"
          >
            <Plus size={16} className="transition-transform group-hover:rotate-90" />
            Create Agent
          </Link>
        </div>
      </div>

      {/* ── Metric Cards ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl border border-slate-200/80 bg-white shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Agents</span>
            <MessageCircle size={16} className="text-indigo-600" />
          </div>
          <p className="mt-3 text-2xl font-black text-slate-900">{agents.length}</p>
          <span className="mt-1 text-[11px] text-slate-400 font-medium">Configured in account</span>
        </div>

        <div className="p-5 rounded-2xl border border-slate-200/80 bg-white shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Connected Numbers</span>
            <PhoneCall size={16} className="text-emerald-600" />
          </div>
          <p className="mt-3 text-2xl font-black text-slate-900">{connectedCount}</p>
          <span className="mt-1 text-[11px] text-emerald-600 font-medium">Meta Verified</span>
        </div>

        <div className="p-5 rounded-2xl border border-slate-200/80 bg-white shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Conversations</span>
            <MessagesSquare size={16} className="text-violet-600" />
          </div>
          <p className="mt-3 text-2xl font-black text-slate-900">{totalConversations}</p>
          <span className="mt-1 text-[11px] text-slate-400 font-medium">WhatsApp threads</span>
        </div>

        <div className="p-5 rounded-2xl border border-slate-200/80 bg-white shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Orders Confirmed</span>
            <ShoppingBag size={16} className="text-amber-600" />
          </div>
          <p className="mt-3 text-2xl font-black text-slate-900">{totalOrders}</p>
          <span className="mt-1 text-[11px] text-slate-400 font-medium">Auto-collected by AI</span>
        </div>
      </div>

      {/* ── Empty State ── */}
      {agents.length === 0 ? (
        <div className="flex min-h-[50vh] flex-col items-center justify-center p-8 text-center rounded-2xl border border-dashed border-slate-200 bg-white">
          <div className="relative mb-6">
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-xl shadow-indigo-200">
              <MessageCircle size={36} />
            </div>
          </div>
          <h2 className="mb-2 text-2xl font-extrabold text-slate-900 tracking-tight">
            Launch Your First WhatsApp AI Agent
          </h2>
          <p className="mb-6 max-w-md text-sm text-slate-500 leading-relaxed">
            Equip your business with an AI assistant that answers questions 24/7, shares products, and captures verified orders directly in WhatsApp.
          </p>
          <Link
            href="/dashboard/whatsapp-agents/create"
            className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition-all hover:bg-indigo-700 hover:shadow-indigo-300"
          >
            <Plus size={16} />
            Start Agent Setup
          </Link>
        </div>
      ) : (
        /* ── Agents Grid ── */
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent) => {
            const isConnected = agent.connectionStatus === "connected";
            const isActive = agent.status === "active";

            return (
              <div
                key={agent._id}
                className="group relative flex flex-col rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-slate-300 overflow-hidden"
              >
                {/* Status Bar */}
                <div
                  className={`h-1.5 w-full ${
                    isConnected ? "bg-emerald-500" : "bg-amber-400"
                  }`}
                />

                <div className="flex flex-col flex-1 p-5 gap-4">
                  {/* Top info */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 tracking-tight">
                        {agent.agentName}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">
                        {agent.businessName}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          isActive
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isActive ? "bg-emerald-500" : "bg-slate-400"
                          }`}
                        />
                        {agent.status.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Phone Connection Badge */}
                  <div className="rounded-xl bg-slate-50 border border-slate-100 p-3 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-slate-600">
                      <PhoneCall size={14} className={isConnected ? "text-emerald-600" : "text-slate-400"} />
                      <span className="font-medium truncate max-w-[150px]">
                        {agent.phoneNumber || "No number connected"}
                      </span>
                    </div>
                    {isConnected ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                        <CheckCircle2 size={12} /> Connected
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600">
                        <AlertCircle size={12} /> Pending Setup
                      </span>
                    )}
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="p-2.5 rounded-xl bg-indigo-50/40 border border-indigo-100/60">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                        Chats
                      </p>
                      <p className="text-base font-extrabold text-slate-900 mt-0.5">
                        {agent.conversationCount || 0}
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-emerald-50/40 border border-emerald-100/60">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                        Orders
                      </p>
                      <p className="text-base font-extrabold text-slate-900 mt-0.5">
                        {agent.orderCount || 0}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-2 pt-2 mt-auto border-t border-slate-100">
                    <Link
                      href={`/dashboard/whatsapp-agents/${agent._id}/edit`}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      <Settings2 size={13} />
                      Configure
                    </Link>

                    <Link
                      href={`/dashboard/whatsapp-agents/${agent._id}/edit?tab=test`}
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-indigo-50 text-indigo-700 px-3 py-2 text-xs font-semibold transition hover:bg-indigo-100"
                    >
                      <PlayCircle size={13} />
                      Test Chat
                    </Link>
                  </div>

                  {/* Bottom secondary actions */}
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                    <button
                      onClick={() => handleToggleStatus(agent)}
                      className="hover:text-slate-700 transition font-medium"
                    >
                      {isActive ? "Turn Inactive" : "Turn Active"}
                    </button>
                    <button
                      onClick={() => handleDelete(agent._id, agent.agentName)}
                      className="text-red-500 hover:text-red-700 transition font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
