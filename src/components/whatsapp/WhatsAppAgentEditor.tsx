"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Clock,
  Sparkles,
  ShoppingBag,
  HelpCircle,
  PhoneCall,
  PlayCircle,
  Settings2,
  CheckCircle2,
  Save,
  Plus,
  Trash2,
  Edit2,
  ExternalLink,
  Copy,
  Send,
  Loader2,
  AlertCircle,
  Check,
  Globe,
  DollarSign,
  MessageCircle,
} from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

interface BusinessHour {
  open: string;
  close: string;
  closed: boolean;
}

interface ProductItem {
  _id?: string;
  name: string;
  description: string;
  category: string;
  price: number;
  currency: string;
  isAvailable: boolean;
  sku?: string;
}

interface FaqItem {
  _id?: string;
  question: string;
  answer: string;
  category: string;
}

interface WhatsAppAgentEditorProps {
  agentId?: string;
}

const DEFAULT_HOURS: Record<string, BusinessHour> = {
  monday: { open: "09:00", close: "18:00", closed: false },
  tuesday: { open: "09:00", close: "18:00", closed: false },
  wednesday: { open: "09:00", close: "18:00", closed: false },
  thursday: { open: "09:00", close: "18:00", closed: false },
  friday: { open: "09:00", close: "18:00", closed: false },
  saturday: { open: "10:00", close: "16:00", closed: false },
  sunday: { open: "10:00", close: "14:00", closed: true },
};

export default function WhatsAppAgentEditor({ agentId }: WhatsAppAgentEditorProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "profile";

  const [activeTab, setActiveTab] = useState(initialTab);
  const [loading, setLoading] = useState(!!agentId);
  const [saving, setSaving] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Form State
  const [agentName, setAgentName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [supportEmail, setSupportEmail] = useState("");
  const [supportPhone, setSupportPhone] = useState("");
  const [industry, setIndustry] = useState("Retail & E-commerce");
  const [timezone, setTimezone] = useState("UTC");
  const [businessHours, setBusinessHours] = useState<Record<string, BusinessHour>>(DEFAULT_HOURS);

  // AI & Prompts
  const [greetingMessage, setGreetingMessage] = useState(
    "Hello! Welcome to our WhatsApp service. How can we assist you today?"
  );
  const [fallbackMessage, setFallbackMessage] = useState(
    "I'm sorry, I couldn't find that information. A member of our team will get back to you shortly."
  );
  const [systemInstructions, setSystemInstructions] = useState(
    "Be polite, helpful, and concise. Only recommend products and prices from the business catalog."
  );
  const [aiModel, setAiModel] = useState("gemini-3.1-flash-lite");
  const [temperature, setTemperature] = useState(0.3);
  const [orderCollectionEnabled, setOrderCollectionEnabled] = useState(true);
  const [status, setStatus] = useState<"active" | "inactive" | "draft">("draft");

  // Meta Cloud API Credentials
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneNumberId, setPhoneNumberId] = useState("");
  const [wabaId, setWabaId] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [webhookSecret, setWebhookSecret] = useState("");
  const [connectionStatus, setConnectionStatus] = useState<"disconnected" | "connecting" | "connected" | "error">("disconnected");

  // Catalog & FAQs
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);

  // Product modal / input
  const [newProdName, setNewProdName] = useState("");
  const [newProdPrice, setNewProdPrice] = useState("");
  const [newProdCategory, setNewProdCategory] = useState("Products");
  const [newProdDesc, setNewProdDesc] = useState("");
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  // FAQ modal / input
  const [newFaqQ, setNewFaqQ] = useState("");
  const [newFaqA, setNewFaqA] = useState("");
  const [newFaqCategory, setNewFaqCategory] = useState("General");
  const [isAddingFaq, setIsAddingFaq] = useState(false);

  // Test Simulator State
  const [testMessages, setTestMessages] = useState<Array<{ sender: "customer" | "agent"; content: string; time: string }>>([
    {
      sender: "agent",
      content: greetingMessage,
      time: "Just now",
    },
  ]);
  const [testInput, setTestInput] = useState("");
  const [testLoading, setTestLoading] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  // Load Agent Data
  useEffect(() => {
    if (!agentId) return;

    const fetchAgent = async () => {
      try {
        setLoading(true);
        const [agentRes, prodRes, faqRes] = await Promise.all([
          axios.get(`/api/whatsapp/agents/${agentId}`),
          axios.get(`/api/whatsapp/agents/${agentId}/products`),
          axios.get(`/api/whatsapp/agents/${agentId}/faqs`),
        ]);

        if (agentRes.data.success) {
          const a = agentRes.data.data;
          setAgentName(a.agentName || "");
          setBusinessName(a.businessName || "");
          setSupportEmail(a.supportEmail || "");
          setSupportPhone(a.supportPhone || "");
          setIndustry(a.industry || "Retail & E-commerce");
          setTimezone(a.timezone || "UTC");
          if (a.businessHours) setBusinessHours(a.businessHours);
          setGreetingMessage(a.greetingMessage || "");
          setFallbackMessage(a.fallbackMessage || "");
          setSystemInstructions(a.systemInstructions || "");
          setAiModel(a.aiModel || "gemini-3.1-flash-lite");
          setTemperature(a.temperature ?? 0.3);
          setOrderCollectionEnabled(a.orderCollectionEnabled ?? true);
          setStatus(a.status || "draft");
          setPhoneNumber(a.phoneNumber || "");
          setPhoneNumberId(a.phoneNumberId || "");
          setWabaId(a.wabaId || "");
          setAccessToken(a.accessToken || "");
          setWebhookSecret(a.webhookSecret || "");
          setConnectionStatus(a.connectionStatus || "disconnected");

          // Reset simulator with agent greeting
          setTestMessages([
            {
              sender: "agent",
              content: a.greetingMessage || "Hello! How can I help you?",
              time: "Just now",
            },
          ]);
        }

        if (prodRes.data.success) setProducts(prodRes.data.data);
        if (faqRes.data.success) setFaqs(faqRes.data.data);
      } catch (err: any) {
        toast.error(err.response?.data?.message || "Failed to load agent");
      } finally {
        setLoading(false);
      }
    };

    fetchAgent();
  }, [agentId]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [testMessages]);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSave = async (publish = false) => {
    if (!agentName.trim()) {
      toast.error("Agent name is required");
      setActiveTab("profile");
      return;
    }
    if (!businessName.trim()) {
      toast.error("Business name is required");
      setActiveTab("profile");
      return;
    }
    if (!supportEmail.trim()) {
      toast.error("Support email is required");
      setActiveTab("profile");
      return;
    }

    try {
      setSaving(true);
      const newStatus = publish ? "active" : status;

      const payload = {
        agentName,
        businessName,
        supportEmail,
        supportPhone,
        industry,
        timezone,
        businessHours,
        greetingMessage,
        fallbackMessage,
        systemInstructions,
        aiModel,
        temperature,
        orderCollectionEnabled,
        phoneNumber,
        phoneNumberId,
        wabaId,
        accessToken,
        webhookSecret,
        status: newStatus,
      };

      let currentId = agentId;

      if (agentId) {
        await axios.put(`/api/whatsapp/agents/${agentId}`, payload);
        toast.success(publish ? "Agent published & activated!" : "Settings saved successfully");
      } else {
        const res = await axios.post("/api/whatsapp/agents", payload);
        if (res.data.success) {
          currentId = res.data.data._id;
          toast.success("WhatsApp agent created!");
          router.push(`/dashboard/whatsapp-agents/${currentId}/edit?tab=knowledge`);
          return;
        }
      }

      if (publish) setStatus("active");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to save agent");
    } finally {
      setSaving(false);
    }
  };

  const handleAddProduct = async () => {
    if (!newProdName.trim() || !newProdPrice) {
      toast.error("Product name and price are required");
      return;
    }
    if (!agentId) {
      toast.error("Please save business details first");
      return;
    }

    try {
      const res = await axios.post(`/api/whatsapp/agents/${agentId}/products`, {
        name: newProdName,
        price: parseFloat(newProdPrice),
        category: newProdCategory,
        description: newProdDesc,
        currency: "USD",
        isAvailable: true,
      });

      if (res.data.success) {
        setProducts([res.data.data, ...products]);
        setNewProdName("");
        setNewProdPrice("");
        setNewProdDesc("");
        setIsAddingProduct(false);
        toast.success("Product added to catalog");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to add product");
    }
  };

  const handleDeleteProduct = async (prodId: string) => {
    if (!confirm("Delete this product?")) return;
    try {
      await axios.delete(`/api/whatsapp/agents/${agentId}/products/${prodId}`);
      setProducts(products.filter((p) => p._id !== prodId));
      toast.success("Product deleted");
    } catch {
      toast.error("Failed to delete product");
    }
  };

  const handleAddFaq = async () => {
    if (!newFaqQ.trim() || !newFaqA.trim()) {
      toast.error("Question and answer are required");
      return;
    }
    if (!agentId) {
      toast.error("Please save business details first");
      return;
    }

    try {
      const res = await axios.post(`/api/whatsapp/agents/${agentId}/faqs`, {
        question: newFaqQ,
        answer: newFaqA,
        category: newFaqCategory,
      });

      if (res.data.success) {
        setFaqs([res.data.data, ...faqs]);
        setNewFaqQ("");
        setNewFaqA("");
        setIsAddingFaq(false);
        toast.success("FAQ added");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to add FAQ");
    }
  };

  const handleDeleteFaq = async (faqId: string) => {
    if (!confirm("Delete this FAQ?")) return;
    try {
      await axios.delete(`/api/whatsapp/agents/${agentId}/faqs/${faqId}`);
      setFaqs(faqs.filter((f) => f._id !== faqId));
      toast.success("FAQ deleted");
    } catch {
      toast.error("Failed to delete FAQ");
    }
  };

  const handleSendTestMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testInput.trim() || testLoading) return;

    if (!agentId) {
      toast.error("Please save business details first to enable testing");
      return;
    }

    const userText = testInput.trim();
    setTestInput("");
    setTestMessages((prev) => [
      ...prev,
      { sender: "customer", content: userText, time: "Just now" },
    ]);

    setTestLoading(true);
    try {
      const res = await axios.post(`/api/whatsapp/agents/${agentId}/test`, {
        message: userText,
        customerName: "Alex (Test)",
      });

      if (res.data.success) {
        const reply = res.data.data.reply;
        setTestMessages((prev) => [
          ...prev,
          { sender: "agent", content: reply, time: "Just now" },
        ]);
      }
    } catch (err: any) {
      setTestMessages((prev) => [
        ...prev,
        {
          sender: "agent",
          content: "Sorry, I had trouble contacting Gemini. Please verify your GEMINI_API_KEY.",
          time: "Just now",
        },
      ]);
    } finally {
      setTestLoading(false);
    }
  };

  const publicAppUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_APP_URL || "https://your-domain.com";
  const webhookCallbackUrl = `${publicAppUrl}/api/whatsapp/webhook`;

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
        <p className="text-sm font-medium text-slate-500">Loading agent configuration…</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 font-sans pb-16">
      {/* ── Top Bar ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-5">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/whatsapp-agents"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 transition"
          >
            <ArrowLeft size={16} />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              {agentId ? agentName || "Configure Agent" : "Create WhatsApp AI Agent"}
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              {agentId ? "Fine-tune prompts, catalog, Meta credentials & test responses" : "Follow the steps below to build your WhatsApp AI assistant"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          <button
            onClick={() => handleSave(false)}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            Save Draft
          </button>

          <button
            onClick={() => handleSave(true)}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-200 hover:bg-indigo-700 transition"
          >
            {saving ? <Loader2 size={14} className="animate-spin text-white" /> : <CheckCircle2 size={14} />}
            Publish & Activate
          </button>
        </div>
      </div>

      {/* ── Tabs Navigation ── */}
      <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-hide gap-2">
        {[
          { id: "profile", label: "Business Details", icon: Building2 },
          { id: "knowledge", label: "Products & FAQs", icon: ShoppingBag, count: products.length + faqs.length },
          { id: "connect", label: "Connect WhatsApp", icon: PhoneCall, badge: connectionStatus === "connected" ? "Connected" : "Setup" },
          { id: "test", label: "Test Your Agent", icon: PlayCircle },
          { id: "settings", label: "Agent Settings", icon: Settings2 },
          { id: "review", label: "Review & Publish", icon: CheckCircle2 },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold border-b-2 transition-all whitespace-nowrap ${
                isActive
                  ? "border-indigo-600 text-indigo-600 bg-indigo-50/40 rounded-t-lg"
                  : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
              }`}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600 font-bold">
                  {tab.count}
                </span>
              )}
              {tab.badge && (
                <span
                  className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold uppercase tracking-wider ${
                    tab.badge === "Connected"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ── TAB 1: Business Details ── */}
      {activeTab === "profile" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900">Business Profile</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Tell your WhatsApp agent who it represents and how to identify your company.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Agent Identifier Name *
                </label>
                <input
                  type="text"
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                  placeholder="e.g. SupportPilot Concierge"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Official Business Name *
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Artisan Roasters Coffee"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Business Support Email *
                </label>
                <input
                  type="email"
                  value={supportEmail}
                  onChange={(e) => setSupportEmail(e.target.value)}
                  placeholder="orders@yourbusiness.com"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Support Phone / Hotline
                </label>
                <input
                  type="text"
                  value={supportPhone}
                  onChange={(e) => setSupportPhone(e.target.value)}
                  placeholder="+1 (555) 019-2834"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Industry / Category
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white"
                >
                  <option>Retail & E-commerce</option>
                  <option>Food & Restaurants</option>
                  <option>Professional Services</option>
                  <option>Health & Beauty</option>
                  <option>Home & Auto Services</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Operating Timezone
                </label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white"
                >
                  <option value="UTC">UTC (Universal)</option>
                  <option value="America/New_York">Eastern Time (US/Canada)</option>
                  <option value="America/Chicago">Central Time (US/Canada)</option>
                  <option value="America/Denver">Mountain Time (US/Canada)</option>
                  <option value="America/Los_Angeles">Pacific Time (US/Canada)</option>
                  <option value="Europe/London">London / GMT</option>
                  <option value="Europe/Paris">Paris / Berlin / CET</option>
                  <option value="Asia/Dubai">Dubai / GST</option>
                  <option value="Asia/Karachi">Karachi / PKT</option>
                  <option value="Asia/Singapore">Singapore / SGT</option>
                  <option value="Australia/Sydney">Sydney / AEST</option>
                </select>
              </div>
            </div>
          </div>

          {/* Business Hours Schedule */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Operating Schedule</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                The AI agent checks these hours to answer questions like &quot;Are you open right now?&quot; and notify customers outside business hours.
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {Object.entries(businessHours).map(([day, schedule]) => (
                <div key={day} className="py-2.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 capitalize w-24">
                    {day}
                  </span>

                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-1.5 text-slate-500 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={schedule.closed}
                        onChange={(e) => {
                          setBusinessHours({
                            ...businessHours,
                            [day]: { ...schedule, closed: e.target.checked },
                          });
                        }}
                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span>Closed</span>
                    </label>

                    {!schedule.closed && (
                      <div className="flex items-center gap-2">
                        <input
                          type="time"
                          value={schedule.open}
                          onChange={(e) => {
                            setBusinessHours({
                              ...businessHours,
                              [day]: { ...schedule, open: e.target.value },
                            });
                          }}
                          className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-800"
                        />
                        <span className="text-slate-400">to</span>
                        <input
                          type="time"
                          value={schedule.close}
                          onChange={(e) => {
                            setBusinessHours({
                              ...businessHours,
                              [day]: { ...schedule, close: e.target.value },
                            });
                          }}
                          className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-800"
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => handleSave(false)}
              className="rounded-xl bg-indigo-600 px-6 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-200 hover:bg-indigo-700 transition"
            >
              Continue to Knowledge Base
            </button>
          </div>
        </div>
      )}

      {/* ── TAB 2: Business Knowledge (Products & FAQs) ── */}
      {activeTab === "knowledge" && (
        <div className="space-y-6">
          {/* Products Catalog */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">Products & Services Catalog</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Items your WhatsApp agent knows about and can take orders for. Gemini will never invent prices.
                </p>
              </div>
              <button
                onClick={() => setIsAddingProduct(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 text-indigo-700 px-3.5 py-2 text-xs font-semibold hover:bg-indigo-100 transition"
              >
                <Plus size={14} /> Add Item
              </button>
            </div>

            {isAddingProduct && (
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                <p className="text-xs font-bold text-slate-800">Add New Product or Service</p>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Item Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Premium Espresso Beans (1kg)"
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Price (USD) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="e.g. 24.50"
                      value={newProdPrice}
                      onChange={(e) => setNewProdPrice(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Category
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Coffee, Pastry, Service"
                      value={newProdCategory}
                      onChange={(e) => setNewProdCategory(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Description & Specifications
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Single-origin Arabica, medium roast with chocolate notes."
                    value={newProdDesc}
                    onChange={(e) => setNewProdDesc(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    onClick={() => setIsAddingProduct(false)}
                    className="px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddProduct}
                    className="rounded-lg bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                  >
                    Save Product
                  </button>
                </div>
              </div>
            )}

            {products.length === 0 ? (
              <div className="p-8 text-center border border-dashed border-slate-200 rounded-xl">
                <ShoppingBag size={28} className="mx-auto text-slate-300 mb-2" />
                <p className="text-xs font-semibold text-slate-700">No products added yet</p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Add products or services so your WhatsApp AI agent can quote accurate prices and take orders.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
                {products.map((item) => (
                  <div key={item._id} className="p-3.5 flex items-center justify-between hover:bg-slate-50/60 transition">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900">{item.name}</span>
                        <span className="text-[10px] font-semibold px-2 py-0.2 rounded-full bg-slate-100 text-slate-600">
                          {item.category}
                        </span>
                      </div>
                      {item.description && (
                        <p className="text-[11px] text-slate-500 mt-0.5">{item.description}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-bold text-indigo-600">
                        ${item.price.toFixed(2)}
                      </span>
                      <button
                        onClick={() => handleDeleteProduct(item._id!)}
                        className="text-slate-400 hover:text-red-500 transition"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Frequently Asked Questions */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">Frequently Asked Questions (FAQs)</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Teach your agent policies regarding shipping, returns, payment options, and locations.
                </p>
              </div>
              <button
                onClick={() => setIsAddingFaq(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 text-indigo-700 px-3.5 py-2 text-xs font-semibold hover:bg-indigo-100 transition"
              >
                <Plus size={14} /> Add FAQ
              </button>
            </div>

            {isAddingFaq && (
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                <p className="text-xs font-bold text-slate-800">New FAQ Entry</p>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Question *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Do you offer same-day delivery?"
                    value={newFaqQ}
                    onChange={(e) => setNewFaqQ(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Answer *
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Yes, orders placed before 2 PM qualify for same-day delivery."
                    value={newFaqA}
                    onChange={(e) => setNewFaqA(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    onClick={() => setIsAddingFaq(false)}
                    className="px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddFaq}
                    className="rounded-lg bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                  >
                    Save FAQ
                  </button>
                </div>
              </div>
            )}

            {faqs.length === 0 ? (
              <div className="p-8 text-center border border-dashed border-slate-200 rounded-xl">
                <HelpCircle size={28} className="mx-auto text-slate-300 mb-2" />
                <p className="text-xs font-semibold text-slate-700">No FAQs created yet</p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Add answers to common customer questions to handle queries automatically.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
                {faqs.map((faq) => (
                  <div key={faq._id} className="p-3.5 flex items-start justify-between hover:bg-slate-50/60 transition gap-4">
                    <div>
                      <p className="text-xs font-bold text-slate-900">{faq.question}</p>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{faq.answer}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteFaq(faq._id!)}
                      className="text-slate-400 hover:text-red-500 transition flex-shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── TAB 3: Connect WhatsApp (Official Meta Onboarding) ── */}
      {activeTab === "connect" && (
        <div className="space-y-6">
          {/* Connection Status Card */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    phoneNumberId
                      ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  <MessageCircle size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-slate-900">
                      Meta WhatsApp Business Platform
                    </h2>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        phoneNumberId
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {phoneNumberId ? "Active & Linked" : "Setup Required"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Official Cloud API connection with webhook event handling.
                  </p>
                </div>
              </div>

              {phoneNumberId && (
                <div className="text-right">
                  <span className="text-[11px] font-semibold text-slate-500">Connected Phone Number:</span>
                  <p className="text-sm font-bold text-slate-900">{phoneNumber || "Meta Test Number"}</p>
                </div>
              )}
            </div>
          </div>

          {/* Webhook Configuration Details */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Meta Webhook Configuration</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Copy these credentials into your Meta for Developers Dashboard under <strong>WhatsApp &gt; Configuration</strong>.
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Callback URL (Webhook Endpoint)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={webhookCallbackUrl}
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-mono text-slate-700 select-all"
                  />
                  <button
                    onClick={() => copyToClipboard(webhookCallbackUrl, "url")}
                    className="flex items-center gap-1 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition"
                  >
                    {copiedField === "url" ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                    Copy
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Verify Token
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={webhookSecret || "supportpilot_verify_token_2026"}
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-mono text-slate-700 select-all"
                  />
                  <button
                    onClick={() => copyToClipboard(webhookSecret || "supportpilot_verify_token_2026", "token")}
                    className="flex items-center gap-1 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition"
                  >
                    {copiedField === "token" ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                    Copy
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Meta API Credentials Form */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-5">
            <div>
              <h3 className="text-sm font-bold text-slate-900">WhatsApp Cloud API Credentials</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Obtain these from your Meta Developer App (Test number or live production number).
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone Number ID *
                </label>
                <input
                  type="text"
                  placeholder="e.g. 104829102948192"
                  value={phoneNumberId}
                  onChange={(e) => setPhoneNumberId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  WhatsApp Business Account (WABA) ID
                </label>
                <input
                  type="text"
                  placeholder="e.g. 102938475610293"
                  value={wabaId}
                  onChange={(e) => setWabaId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Display WhatsApp Phone Number
                </label>
                <input
                  type="text"
                  placeholder="e.g. +1 (555) 019-2834"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Permanent System User Access Token
                </label>
                <input
                  type="password"
                  placeholder="EAAG..."
                  value={accessToken}
                  onChange={(e) => setAccessToken(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => handleSave(false)}
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-200 hover:bg-indigo-700 transition"
              >
                Save WhatsApp Credentials
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 4: Test Your Agent (Live Phone Simulator) ── */}
      {activeTab === "test" && (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Simulator Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold">
                <Sparkles size={12} /> Interactive Simulator
              </div>
              <h2 className="text-base font-bold text-slate-900">
                Test Agent in Real Time
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Experience your agent exactly as your customers will on WhatsApp. Ask about products, test business hours, or place a sample order.
              </p>

              <div className="pt-2 border-t border-slate-100 space-y-2 text-xs text-slate-500">
                <p className="font-semibold text-slate-700">Quick Test Scenarios:</p>
                <button
                  onClick={() => setTestInput("Hi, what are your opening hours today?")}
                  className="w-full text-left p-2 rounded-lg bg-slate-50 hover:bg-indigo-50/50 hover:text-indigo-600 transition text-[11px]"
                >
                  &quot;Hi, what are your opening hours today?&quot;
                </button>
                <button
                  onClick={() => setTestInput("What products do you have available?")}
                  className="w-full text-left p-2 rounded-lg bg-slate-50 hover:bg-indigo-50/50 hover:text-indigo-600 transition text-[11px]"
                >
                  &quot;What products do you have available?&quot;
                </button>
                <button
                  onClick={() => setTestInput("I would like to order 2 items please.")}
                  className="w-full text-left p-2 rounded-lg bg-slate-50 hover:bg-indigo-50/50 hover:text-indigo-600 transition text-[11px]"
                >
                  &quot;I would like to order 2 items please.&quot;
                </button>
                <button
                  onClick={() => setTestInput("YES, confirm order to 123 Main St")}
                  className="w-full text-left p-2 rounded-lg bg-slate-50 hover:bg-emerald-50/50 hover:text-emerald-700 transition text-[11px]"
                >
                  &quot;YES, confirm order to 123 Main St&quot;
                </button>
              </div>
            </div>
          </div>

          {/* Smartphone Simulator Frame */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="w-full max-w-sm rounded-[2.5rem] border-[8px] border-slate-800 bg-[#efeae2] shadow-2xl overflow-hidden flex flex-col h-[580px]">
              {/* WhatsApp App Bar */}
              <div className="bg-[#075e54] text-white px-4 py-3 flex items-center justify-between shadow">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">
                    {businessName.slice(0, 2).toUpperCase() || "SP"}
                  </div>
                  <div>
                    <p className="text-xs font-bold leading-tight truncate max-w-[170px]">
                      {businessName || "WhatsApp Business"}
                    </p>
                    <p className="text-[10px] text-emerald-200">Official Business Account</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <PhoneCall size={14} />
                </div>
              </div>

              {/* Chat Thread */}
              <div
                ref={chatScrollRef}
                className="flex-1 p-3.5 overflow-y-auto space-y-3 font-sans text-xs"
              >
                <div className="text-center my-1">
                  <span className="bg-amber-100/80 text-amber-900 text-[10px] px-2.5 py-1 rounded-md shadow-xs">
                    🔒 Messages are end-to-end encrypted
                  </span>
                </div>

                {testMessages.map((msg, idx) => {
                  const isAgent = msg.sender === "agent";
                  return (
                    <div
                      key={idx}
                      className={`flex ${isAgent ? "justify-start" : "justify-end"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-xl px-3 py-2 shadow-xs whitespace-pre-wrap ${
                          isAgent
                            ? "bg-white text-slate-900 rounded-tl-none border border-slate-200/50"
                            : "bg-[#dcf8c6] text-slate-900 rounded-tr-none"
                        }`}
                      >
                        <p className="leading-relaxed text-[12px]">{msg.content}</p>
                        <div className="flex justify-end mt-1 text-[9px] text-slate-400">
                          {msg.time}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {testLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white rounded-xl px-3 py-2 shadow-xs rounded-tl-none flex items-center gap-1.5 text-slate-400 text-xs">
                      <Loader2 size={12} className="animate-spin text-emerald-600" />
                      <span>Typing reply…</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input Bar */}
              <form
                onSubmit={handleSendTestMessage}
                className="bg-[#f0f2f5] p-2 flex items-center gap-2 border-t border-slate-200"
              >
                <input
                  type="text"
                  placeholder="Type a message…"
                  value={testInput}
                  onChange={(e) => setTestInput(e.target.value)}
                  className="flex-1 bg-white rounded-full px-4 py-2 text-xs text-slate-800 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={testLoading || !testInput.trim()}
                  className="h-8 w-8 rounded-full bg-[#075e54] text-white flex items-center justify-center hover:bg-[#064e46] transition disabled:opacity-40"
                >
                  <Send size={14} />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 5: Agent Settings ── */}
      {activeTab === "settings" && (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-6">
          <div>
            <h2 className="text-base font-bold text-slate-900">AI Prompt & Settings</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Customize greetings, order collection behavior, and Gemini model tuning.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Greeting Message
              </label>
              <textarea
                rows={2}
                value={greetingMessage}
                onChange={(e) => setGreetingMessage(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Fallback Message (When info is unknown)
              </label>
              <textarea
                rows={2}
                value={fallbackMessage}
                onChange={(e) => setFallbackMessage(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Custom System Instructions
              </label>
              <textarea
                rows={3}
                value={systemInstructions}
                onChange={(e) => setSystemInstructions(e.target.value)}
                placeholder="Specific tone guidelines, VIP customer instructions, etc."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-800">Order Collection Feature</p>
                <p className="text-[11px] text-slate-500">
                  Allow customers to place confirmed orders that save into your database and notify you.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={orderCollectionEnabled}
                  onChange={(e) => setOrderCollectionEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  AI Model
                </label>
                <select
                  value={aiModel}
                  onChange={(e) => setAiModel(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500 bg-white"
                >
                  <option value="gemini-3.1-flash-lite">Gemini 3.1 Flash Lite (Recommended - Ultra Fast)</option>
                  <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
                  <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Creativity / Temperature ({temperature})
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer mt-2"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 6: Review & Publish ── */}
      {activeTab === "review" && (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-6">
          <div>
            <h2 className="text-base font-bold text-slate-900">Review & Launch Readiness</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Review your setup checklist before going live with customers.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-3">
                {businessName && supportEmail ? (
                  <CheckCircle2 size={18} className="text-emerald-600" />
                ) : (
                  <AlertCircle size={18} className="text-amber-500" />
                )}
                <div>
                  <p className="text-xs font-bold text-slate-800">Business Details</p>
                  <p className="text-[11px] text-slate-500">
                    {businessName || "No business name set"} ({supportEmail || "Missing email"})
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab("profile")}
                className="text-xs font-semibold text-indigo-600 hover:underline"
              >
                Edit
              </button>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-3">
                {products.length > 0 ? (
                  <CheckCircle2 size={18} className="text-emerald-600" />
                ) : (
                  <AlertCircle size={18} className="text-amber-500" />
                )}
                <div>
                  <p className="text-xs font-bold text-slate-800">Knowledge Base & Catalog</p>
                  <p className="text-[11px] text-slate-500">
                    {products.length} products/services and {faqs.length} FAQs configured.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab("knowledge")}
                className="text-xs font-semibold text-indigo-600 hover:underline"
              >
                Edit
              </button>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-3">
                {phoneNumberId ? (
                  <CheckCircle2 size={18} className="text-emerald-600" />
                ) : (
                  <AlertCircle size={18} className="text-amber-500" />
                )}
                <div>
                  <p className="text-xs font-bold text-slate-800">Meta WhatsApp Connection</p>
                  <p className="text-[11px] text-slate-500">
                    {phoneNumberId ? `Linked to Phone ID: ${phoneNumberId}` : "WhatsApp credentials not yet connected."}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab("connect")}
                className="text-xs font-semibold text-indigo-600 hover:underline"
              >
                Connect
              </button>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-emerald-600" />
                <div>
                  <p className="text-xs font-bold text-slate-800">Current Agent Status</p>
                  <p className="text-[11px] text-slate-500">
                    Status: <strong className="capitalize">{status}</strong>
                  </p>
                </div>
              </div>
              <span
                className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                  status === "active" ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-700"
                }`}
              >
                {status}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-indigo-950">Ready to go live?</p>
              <p className="text-[11px] text-indigo-700">
                Activating your agent allows it to begin responding to incoming WhatsApp customer messages automatically.
              </p>
            </div>
            <button
              onClick={() => handleSave(true)}
              disabled={saving}
              className="rounded-xl bg-indigo-600 px-6 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-200 hover:bg-indigo-700 transition"
            >
              {saving ? "Publishing…" : "Publish & Activate Now"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
