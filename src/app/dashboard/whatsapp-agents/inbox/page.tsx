"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  MessageCircle,
  Search,
  Send,
  PhoneCall,
  CheckCheck,
  Check,
  Clock,
  User,
  ShoppingBag,
  Loader2,
  RefreshCw,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

interface AgentOption {
  _id: string;
  agentName: string;
  businessName: string;
}

interface ConversationItem {
  _id: string;
  agentId: string;
  customerPhone: string;
  customerName: string;
  lastMessage: string;
  lastMessageTimestamp: string;
  unreadCount: number;
  status: "open" | "resolved" | "pending_order";
  isSimulated?: boolean;
}

interface MessageItem {
  id: string;
  sender: "customer" | "agent" | "system";
  type: "text" | "order" | "interactive";
  content: string;
  timestamp: string;
  status: "sent" | "delivered" | "read" | "failed";
}

export default function WhatsAppInboxPage() {
  const [agents, setAgents] = useState<AgentOption[]>([]);
  const [selectedAgentId, setSelectedAgentId] = useState<string>("");
  const [conversations, setConversations] = useState<ConversationItem[]>([]);
  const [selectedConvId, setSelectedConvId] = useState<string | null>(null);
  const [activeConversation, setActiveConversation] = useState<{
    _id: string;
    customerPhone: string;
    customerName: string;
    status: string;
    messages: MessageItem[];
  } | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [replyText, setReplyText] = useState("");
  const [loadingAgents, setLoadingAgents] = useState(true);
  const [loadingConvs, setLoadingConvs] = useState(false);
  const [loadingChat, setLoadingChat] = useState(false);
  const [sendingReply, setSendingReply] = useState(false);

  const threadEndRef = useRef<HTMLDivElement | null>(null);

  // Fetch agents on mount
  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const res = await axios.get("/api/whatsapp/agents");
        if (res.data.success) {
          setAgents(res.data.data);
          if (res.data.data.length > 0) {
            setSelectedAgentId(res.data.data[0]._id);
          }
        }
      } catch (err: any) {
        toast.error("Failed to load agents");
      } finally {
        setLoadingAgents(false);
      }
    };
    fetchAgents();
  }, []);

  // Fetch conversations when selectedAgentId changes
  useEffect(() => {
    if (!selectedAgentId) return;

    const fetchConversations = async () => {
      setLoadingConvs(true);
      try {
        const res = await axios.get(`/api/whatsapp/agents/${selectedAgentId}/conversations`);
        if (res.data.success) {
          setConversations(res.data.data);
          if (res.data.data.length > 0 && !selectedConvId) {
            setSelectedConvId(res.data.data[0]._id);
          }
        }
      } catch (err: any) {
        toast.error("Failed to load conversations");
      } finally {
        setLoadingConvs(false);
      }
    };

    fetchConversations();
  }, [selectedAgentId]);

  // Fetch specific conversation details & messages
  useEffect(() => {
    if (!selectedAgentId || !selectedConvId) {
      setActiveConversation(null);
      return;
    }

    const fetchChatThread = async () => {
      setLoadingChat(true);
      try {
        const res = await axios.get(
          `/api/whatsapp/agents/${selectedAgentId}/conversations/${selectedConvId}`
        );
        if (res.data.success) {
          setActiveConversation(res.data.data);
        }
      } catch (err: any) {
        toast.error("Failed to load message thread");
      } finally {
        setLoadingChat(false);
      }
    };

    fetchChatThread();
  }, [selectedAgentId, selectedConvId]);

  // Scroll to bottom of message thread
  useEffect(() => {
    if (threadEndRef.current) {
      threadEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeConversation?.messages]);

  const handleSendManualReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || sendingReply || !selectedAgentId || !selectedConvId) return;

    const textToSend = replyText.trim();
    setReplyText("");
    setSendingReply(true);

    try {
      const res = await axios.post(
        `/api/whatsapp/agents/${selectedAgentId}/conversations/${selectedConvId}`,
        { message: textToSend }
      );

      if (res.data.success) {
        setActiveConversation(res.data.data);
        toast.success("Reply sent to WhatsApp customer");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to send message");
    } finally {
      setSendingReply(false);
    }
  };

  const filteredConversations = conversations.filter(
    (c) =>
      c.customerName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.customerPhone?.includes(searchQuery)
  );

  if (loadingAgents) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-4 font-sans h-[calc(100vh-140px)] flex flex-col">
      {/* ── Header Bar ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 flex-shrink-0">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Conversations Inbox
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Monitor real-time WhatsApp customer chats, order inquiries, and send manual agent replies.
          </p>
        </div>

        {agents.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Agent:</span>
            <select
              value={selectedAgentId}
              onChange={(e) => {
                setSelectedAgentId(e.target.value);
                setSelectedConvId(null);
              }}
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

      {agents.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center rounded-2xl border border-dashed border-slate-200 bg-white">
          <MessageCircle size={36} className="text-slate-300 mb-3" />
          <h3 className="text-base font-bold text-slate-900">No WhatsApp agents found</h3>
          <p className="text-xs text-slate-500 max-w-sm mt-1">
            Create your first WhatsApp AI agent to begin receiving and viewing customer conversations.
          </p>
        </div>
      ) : (
        /* ── 2-Pane Chat View ── */
        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden min-h-0">
          {/* Left Pane: Conversation List */}
          <div className="md:col-span-5 lg:col-span-4 border-r border-slate-200 flex flex-col h-full bg-slate-50/40">
            {/* Search */}
            <div className="p-3 border-b border-slate-200/80 bg-white">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search phone or name…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
              {loadingConvs ? (
                <div className="flex justify-center p-8">
                  <Loader2 size={20} className="animate-spin text-indigo-600" />
                </div>
              ) : filteredConversations.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs">
                  No conversations recorded yet.
                </div>
              ) : (
                filteredConversations.map((c) => {
                  const isSelected = selectedConvId === c._id;
                  return (
                    <button
                      key={c._id}
                      onClick={() => setSelectedConvId(c._id)}
                      className={`w-full text-left p-3.5 transition-colors flex items-start gap-3 ${
                        isSelected
                          ? "bg-indigo-50/60 border-l-4 border-indigo-600"
                          : "hover:bg-slate-100/60"
                      }`}
                    >
                      <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-xs flex-shrink-0">
                        {c.customerName ? c.customerName[0].toUpperCase() : "C"}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-slate-900 truncate">
                            {c.customerName || "Customer"}
                          </p>
                          <span className="text-[10px] text-slate-400">
                            {new Date(c.lastMessageTimestamp).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        <p className="text-[11px] font-mono text-slate-500 truncate">
                          {c.customerPhone}
                        </p>
                        <p className="text-[11px] text-slate-600 truncate mt-0.5">
                          {c.lastMessage || "No messages yet"}
                        </p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Pane: Active Thread */}
          <div className="md:col-span-7 lg:col-span-8 flex flex-col h-full bg-[#f8fafc]">
            {activeConversation ? (
              <>
                {/* Thread Header */}
                <div className="p-3.5 border-b border-slate-200 bg-white flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                      {activeConversation.customerName ? activeConversation.customerName[0].toUpperCase() : "C"}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        {activeConversation.customerName}
                      </p>
                      <p className="text-[11px] text-slate-500 font-mono">
                        {activeConversation.customerPhone}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    WhatsApp Connected
                  </span>
                </div>

                {/* Message List */}
                <div className="flex-1 p-4 overflow-y-auto space-y-3">
                  {loadingChat ? (
                    <div className="flex justify-center p-8">
                      <Loader2 size={20} className="animate-spin text-indigo-600" />
                    </div>
                  ) : (
                    activeConversation.messages.map((m) => {
                      const isAgent = m.sender === "agent";
                      return (
                        <div
                          key={m.id}
                          className={`flex ${isAgent ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[75%] rounded-2xl px-4 py-2.5 shadow-xs whitespace-pre-wrap ${
                              isAgent
                                ? "bg-indigo-600 text-white rounded-tr-none"
                                : "bg-white text-slate-900 rounded-tl-none border border-slate-200/80"
                            }`}
                          >
                            <p className="text-xs leading-relaxed">{m.content}</p>
                            <div
                              className={`flex items-center justify-end gap-1 mt-1 text-[9px] ${
                                isAgent ? "text-indigo-200" : "text-slate-400"
                              }`}
                            >
                              <span>
                                {new Date(m.timestamp).toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </span>
                              {isAgent && <CheckCheck size={12} />}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                  <div ref={threadEndRef} />
                </div>

                {/* Manual Reply Input */}
                <form
                  onSubmit={handleSendManualReply}
                  className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
                >
                  <input
                    type="text"
                    placeholder="Type an official reply to send directly to this WhatsApp user…"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="flex-1 rounded-xl border border-slate-200 px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    disabled={sendingReply || !replyText.trim()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700 transition disabled:opacity-40"
                  >
                    {sendingReply ? <Loader2 size={13} className="animate-spin" /> : <Send size={13} />}
                    Send
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-400 text-xs">
                Select a conversation from the left to view messages.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
