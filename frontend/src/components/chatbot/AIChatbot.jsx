import { useState, useRef, useEffect, useCallback } from "react";
import {
  Bot, Send, X, MessageCircle, Sparkles, ShoppingBag, Package,
  ChevronRight, RotateCcw, Zap,
} from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { getImageUrl } from "../../utils/imageUrl";
import { formatPrice } from "../../utils/formatPrice";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

// ─── Quick chips ─────────────────────────────────────────────────────────────
const QUICK_CHIPS = [
  { label: "✨ Recommend", msg: "Recommend your best beauty products for me" },
  { label: "💄 Lip deals", msg: "Show me lipstick under PKR 2000" },
  { label: "🌸 Skincare", msg: "Best skincare products for glowing skin" },
  { label: "📦 Track order", msg: "I want to track my order" },
  { label: "🚚 Shipping", msg: "What is your shipping policy?" },
  { label: "💳 Payment", msg: "What payment methods do you accept?" },
  { label: "🏷️ Coupons", msg: "Do you have any discount codes?" },
  { label: "↩️ Returns", msg: "What is your return policy?" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getProductImg = (p) =>
  p?.image || p?.images?.[0] || p?.thumbnail || p?.photo || p?.productImage || "";

const ORDER_PROGRESS = {
  Pending: 10, Confirmed: 25, Processing: 50, Shipped: 75, Delivered: 100, Cancelled: 0,
};
const ORDER_COLOR = {
  Delivered: "#22c55e", Shipped: "#3b82f6", Processing: "#f59e0b",
  Confirmed: "#8b5cf6", Pending: "#9ca3af", Cancelled: "#ef4444",
};

// Simple markdown → JSX renderer (bold, line breaks)
const renderMarkdown = (text = "") => {
  const parts = text.split(/(\*\*[^*]+\*\*|\n\n|\n)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
    if (part === "\n\n") return <br key={i} />;
    if (part === "\n") return <br key={i} />;
    return <span key={i}>{part}</span>;
  });
};

// ─── Product card ─────────────────────────────────────────────────────────────
const ProductCard = ({ product, onAdd }) => {
  const [added, setAdded] = useState(false);
  const img = getImageUrl(getProductImg(product));

  const handleAdd = () => {
    onAdd(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mt-1.5 rounded-xl bg-white p-2.5 shadow-sm border border-pink-100 hover:shadow-md transition-shadow">
      <div className="flex gap-2">
        <img
          src={img}
          alt={product.name || product.title}
          className="h-12 w-12 rounded-lg object-cover bg-pink-50 flex-shrink-0"
          onError={(e) => { e.target.src = "https://placehold.co/48x48/fce4f3/E91E8C?text=💄"; }}
        />
        <div className="flex-1 min-w-0">
          <h4 className="line-clamp-1 font-semibold text-slate-900 text-xs">
            {product.name || product.title}
          </h4>
          <p className="text-[10px] text-pink-400 font-medium">
            {product.category?.name || product.category || "GlamCart"}
          </p>
          {product.description && (
            <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{product.description}</p>
          )}
          <p className="mt-1 font-bold text-pink-500 text-xs">{formatPrice(product.price || 0)}</p>
        </div>
      </div>
      <div className="mt-2 flex gap-1.5">
        <a
          href={`/product/${product._id || product.id}`}
          className="flex-1 rounded-lg border border-pink-200 px-2 py-1 text-center text-[10px] font-semibold text-pink-500 hover:bg-pink-50 transition-colors"
        >
          View
        </a>
        <button
          type="button"
          onClick={handleAdd}
          className={`flex flex-1 items-center justify-center gap-1 rounded-lg px-2 py-1 text-[10px] font-semibold text-white transition-all ${
            added ? "bg-green-500 scale-95" : "bg-pink-500 hover:bg-pink-600"
          }`}
        >
          <ShoppingBag size={10} />
          {added ? "Added! ✓" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

// ─── Order card ───────────────────────────────────────────────────────────────
const OrderCard = ({ order }) => {
  const pct = ORDER_PROGRESS[order.status] || 10;
  const color = ORDER_COLOR[order.status] || "#E91E8C";
  const steps = ["Pending", "Confirmed", "Processing", "Shipped", "Delivered"];
  return (
    <div className="mt-2 rounded-2xl bg-white p-3.5 border border-pink-100">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-slate-900">{order.orderNumber || "GC-ORDER"}</span>
        <span className="text-[10px] font-semibold text-white px-2.5 py-0.5 rounded-full" style={{ background: color }}>
          {order.status}
        </span>
      </div>
      {order.estimatedDelivery && (
        <p className="text-[10px] text-slate-500 mb-2 flex items-center gap-1">
          <Package size={10} /> Est. delivery: {order.estimatedDelivery}
        </p>
      )}
      <div className="mb-2">
        <div className="h-1.5 bg-pink-50 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}aa, ${color})` }}
          />
        </div>
        <div className="flex justify-between mt-1.5">
          {steps.map((s) => (
            <span key={s} className={`text-[9px] font-medium ${pct >= ORDER_PROGRESS[s] ? "text-pink-500" : "text-slate-300"}`}>
              {s.slice(0, 4)}
            </span>
          ))}
        </div>
      </div>
      {order.total && (
        <p className="text-[10px] text-slate-500 mt-1">
          Total: <span className="font-semibold text-slate-700">{formatPrice(order.total)}</span>
        </p>
      )}
    </div>
  );
};

// ─── Typing indicator ─────────────────────────────────────────────────────────
const TypingDots = () => (
  <div className="flex justify-start items-end gap-2">
    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center flex-shrink-0">
      <Bot size={14} className="text-white" />
    </div>
    <div className="rounded-2xl rounded-bl-sm bg-pink-50 px-4 py-3 flex items-center gap-1.5">
      {[0, 150, 300].map((d) => (
        <span
          key={d}
          className="inline-block w-2 h-2 rounded-full bg-pink-400 animate-bounce"
          style={{ animationDelay: `${d}ms` }}
        />
      ))}
    </div>
  </div>
);

// ─── Message bubble ───────────────────────────────────────────────────────────
const MessageBubble = ({ msg, onAdd, onSend }) => {
  const isUser = msg.role === "user";
  return (
    <div className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}>
      <div className={`flex items-end gap-2 ${isUser ? "flex-row-reverse" : "flex-row"} max-w-[90%]`}>
        {/* Avatar */}
        {!isUser && (
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center flex-shrink-0 mb-0.5">
            <Bot size={14} className="text-white" />
          </div>
        )}

        <div className="flex flex-col gap-1 min-w-0">
          {/* Text bubble */}
          <div
            className={`rounded-2xl px-4 py-3 text-xs leading-relaxed ${
              isUser
                ? "bg-gradient-to-br from-pink-500 to-rose-500 text-white rounded-br-sm shadow-sm shadow-pink-200"
                : "bg-pink-50 text-slate-700 rounded-bl-sm"
            }`}
          >
            <p className="whitespace-pre-wrap">{renderMarkdown(msg.reply)}</p>

            {/* Products */}
            {msg.type === "products" && msg.products?.length > 0 && (
              <div className="space-y-2 mt-2">
                {msg.products.slice(0, 4).map((p, pi) => (
                  <ProductCard key={p._id || p.id || pi} product={p} onAdd={onAdd} />
                ))}
              </div>
            )}

            {/* Order */}
            {msg.type === "order" && msg.order && <OrderCard order={msg.order} />}
          </div>
        </div>
      </div>

      {/* Suggestion pills */}
      {!isUser && msg.suggestions?.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5 pl-9">
          {msg.suggestions.slice(0, 4).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onSend(s)}
              className="flex items-center gap-1 rounded-full border border-pink-100 bg-white px-3 py-1.5 text-[11px] font-semibold text-pink-500 hover:bg-pink-50 hover:border-pink-200 transition-all"
            >
              {s} <ChevronRight size={9} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// ─── Main component ───────────────────────────────────────────────────────────
const AIChatbot = () => {
  const { cartItems, cartTotal, cartCount, addToCart } = useShop();

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      type: "text",
      reply: "Hi! I'm GlamBot 💄 — your AI beauty assistant powered by Claude.\n\nAsk me ANYTHING — product recommendations, beauty tips, order tracking, or just have a chat! I'm as smart as GPT ✨",
      suggestions: [
        "Recommend best products ✨",
        "Lipstick under PKR 2000 💄",
        "Best skincare for dry skin 🌸",
        "Tell me a fun beauty fact 💡",
        "Do you have any coupons? 🏷️",
      ],
    },
  ]);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const historyRef = useRef([]); // Anthropic-format message history

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150);
  }, [open]);

  // ─── Send message ───────────────────────────────────────────────────────────
  const handleSend = useCallback(async (customMsg = "") => {
    const text = (customMsg || input).trim();
    if (!text || loading) return;
    setInput("");

    // Add user bubble
    setMessages((prev) => [...prev, { role: "user", type: "text", reply: text }]);
    setLoading(true);

    // Build cart context suffix
    const cartCtx = cartItems.length > 0
      ? ` [User cart: ${cartCount} items, total ${formatPrice(cartTotal)}: ${cartItems.map((i) => `${i.name || i.title} x${i.quantity}`).join(", ")}]`
      : "";

    // Append to conversation history
    historyRef.current.push({ role: "user", content: text + cartCtx });

    try {
      const res = await fetch(`${API_BASE}/chatbot/ai`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: historyRef.current.slice(-20), // last 10 turns
          cartItems,
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      // Save to history
      historyRef.current.push({
        role: "assistant",
        content: data.reply || "",
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          type: data.type || "text",
          reply: data.reply || "Here you go! 💄",
          products: data.products || [],
          order: data.order || null,
          suggestions: data.suggestions || [],
        },
      ]);
    } catch (err) {
      console.warn("AI proxy failed, trying rule-based fallback:", err.message);

      // ── Rule-based fallback ──────────────────────────────────────────────
      try {
        const fallRes = await fetch(`${API_BASE}/chatbot`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text, cartItems }),
        });
        const fallData = await fallRes.json();

        historyRef.current.push({ role: "assistant", content: fallData.reply || "" });

        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            type: fallData.type || "text",
            reply: fallData.reply || "Here you go!",
            products: fallData.products || [],
            order: fallData.order || null,
            suggestions: fallData.suggestions || ["Show products", "Shipping info"],
          },
        ]);
      } catch (_) {
        historyRef.current.push({ role: "assistant", content: "Sorry, connection issue." });
        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            type: "text",
            reply: "⚠️ I'm having trouble connecting right now. Please try again in a moment!",
            suggestions: ["Try again", "Shipping policy?", "Show bestsellers"],
          },
        ]);
      }
    } finally {
      setLoading(false);
    }
  }, [input, loading, cartItems, cartTotal, cartCount]);

  const handleReset = () => {
    historyRef.current = [];
    setMessages([
      {
        role: "bot",
        type: "text",
        reply: "Chat cleared! 🌸 How can I help you today?",
        suggestions: ["Recommend products ✨", "Beauty tips 💡", "Track my order 📦"],
      },
    ]);
  };

  const handleAddToCart = (product) => addToCart(product, 1);

  return (
    <>
      {/* ── Floating button ── */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-[999] group flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-2xl shadow-pink-300/50 hover:scale-110 transition-all duration-300"
          aria-label="Open GlamBot"
        >
          <MessageCircle size={28} className="group-hover:scale-110 transition-transform" />
          {/* Pulse ring */}
          <span className="absolute inset-0 rounded-full bg-pink-400 opacity-30 animate-ping" />
        </button>
      )}

      {/* ── Chat window ── */}
      {open && (
        <div className="fixed bottom-6 right-6 z-[999] flex h-[480px] w-[340px] max-w-[92vw] flex-col overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-2xl shadow-pink-200/40 max-sm:bottom-0 max-sm:left-0 max-sm:right-0 max-sm:h-[100dvh] max-sm:w-full max-sm:rounded-none">

          {/* ── Header ── */}
          <div className="flex-shrink-0 bg-gradient-to-r from-pink-500 via-pink-500 to-rose-500 px-4 py-2.5 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/30">
                  <Bot size={18} />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-white" />
                </div>
                <div>
                  <h3 className="font-bold text-xs leading-tight flex items-center gap-1">
                    GlamBot AI <Zap size={10} className="text-yellow-300" />
                  </h3>
                  <p className="text-[10px] text-pink-100">Powered by Claude · Always online</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Clear chat"
                  className="rounded-xl p-2 hover:bg-white/20 transition-colors"
                >
                  <RotateCcw size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-1.5 text-xs font-semibold hover:bg-white/20 transition-colors flex items-center gap-1"
                >
                  <X size={13} /> Close
                </button>
              </div>
            </div>
          </div>

          {/* ── Quick chips ── */}
          <div className="flex-shrink-0 flex gap-1.5 overflow-x-auto px-3 py-1.5 border-b border-pink-50 no-scrollbar">
            {QUICK_CHIPS.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() => handleSend(c.msg)}
                disabled={loading}
                className="flex-shrink-0 rounded-full border border-pink-100 bg-pink-50 px-3 py-1 text-[11px] font-semibold text-pink-500 hover:bg-pink-100 hover:border-pink-200 transition-all disabled:opacity-40"
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* ── Messages ── */}
          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 scroll-smooth">
            {messages.map((msg, i) => (
              <MessageBubble
                key={i}
                msg={msg}
                onAdd={handleAddToCart}
                onSend={handleSend}
              />
            ))}
            {loading && <TypingDots />}
            <div ref={bottomRef} />
          </div>

          {/* ── Input ── */}
          <div className="flex-shrink-0 border-t border-pink-100 px-3 py-2 bg-white">
            <div className="flex items-center gap-2 rounded-xl border border-pink-100 bg-gradient-to-r from-pink-50/60 to-rose-50/40 px-3 py-2 focus-within:border-pink-300 focus-within:shadow-sm transition-all">
              <Sparkles size={14} className="text-pink-400 flex-shrink-0" />
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask me anything..."
                className="flex-1 bg-transparent text-xs outline-none text-slate-700 placeholder:text-slate-400"
                disabled={loading}
                maxLength={500}
              />
              <button
                type="button"
                onClick={() => handleSend()}
                disabled={loading || !input.trim()}
                className="rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 p-2 text-white hover:opacity-90 disabled:opacity-40 transition-all flex-shrink-0 shadow-sm shadow-pink-200"
              >
                <Send size={13} />
              </button>
            </div>
            <p className="text-center text-[9px] text-slate-300 mt-1.5">GlamBot · AI-powered · Responses may vary</p>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatbot;