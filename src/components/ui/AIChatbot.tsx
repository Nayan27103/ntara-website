"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot } from "lucide-react";

const RESPONSES: Record<string, string> = {
  default:
    "Hello! I'm NTara AI Assistant. How can I help you today? Ask about our services, pricing, or how to get started.",
  services:
    "We offer AI Development, Web & Mobile Apps, Cloud Solutions, UI/UX Design, Automation, SaaS, Cybersecurity, and Data Analytics.",
  pricing:
    "Our plans start at $999/month for Starter, $2,499 for Professional (most popular), and $4,999 for Enterprise. Visit our Pricing page for details!",
  contact:
    "Reach us at hello@ntaratech.com or visit our Contact page. We'd love to hear about your project!",
};

export function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "bot"; text: string }[]>([
    { role: "bot", text: RESPONSES.default },
  ]);
  const [input, setInput] = useState("");

  const getResponse = (text: string) => {
    const lower = text.toLowerCase();
    if (lower.includes("service")) return RESPONSES.services;
    if (lower.includes("price") || lower.includes("cost")) return RESPONSES.pricing;
    if (lower.includes("contact") || lower.includes("email")) return RESPONSES.contact;
    return "Thanks for your message! Our team will get back to you shortly. For immediate assistance, visit our Contact page.";
  };

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((m) => [...m, { role: "user", text: userMsg }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", text: getResponse(userMsg) }]);
    }, 600);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg glow-blue"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        data-cursor
        aria-label="Open AI chat"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 flex h-[420px] w-[340px] flex-col overflow-hidden rounded-2xl glass-strong shadow-2xl"
          >
            <motion.div className="flex items-center gap-3 border-b border-blue-500/20 bg-blue-500/10 px-4 py-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500">
                <Bot size={16} />
              </div>
              <div>
                <p className="text-sm font-semibold">NTara AI</p>
                <p className="text-xs text-green-400">● Online</p>
              </div>
            </motion.div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: msg.role === "user" ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <motion.div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${
                      msg.role === "user"
                        ? "bg-blue-600 text-white"
                        : "glass text-slate-300"
                    }`}
                  >
                    {msg.text}
                  </motion.div>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-2 border-t border-blue-500/20 p-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask anything..."
                className="flex-1 rounded-full bg-slate-800/50 px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                onClick={send}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 hover:bg-blue-500"
                data-cursor
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
