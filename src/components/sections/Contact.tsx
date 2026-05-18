"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export function Contact() {
  const [focused, setFocused] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const fields = [
    { id: "name", label: "Full Name", type: "text", placeholder: ""
     },
    { id: "email", label: "Email", type: "email", placeholder: "" },
    { id: "subject", label: "Subject", type: "text", placeholder: "" },
  ];

  return (
    <section id="contact" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Contact"
          title="Let's Build Something Great"
          subtitle="Ready to transform your business? Get in touch with our team."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-2xl p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              {fields.map((field) => (
                <div key={field.id}>
                  <label className="mb-1 block text-sm text-slate-400">{field.label}</label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    required
                    onFocus={() => setFocused(field.id)}
                    onBlur={() => setFocused(null)}
                    className={`w-full rounded-xl bg-slate-800/50 px-4 py-3 text-sm outline-none transition-all ${
                      focused === field.id ? "ring-2 ring-blue-500 glow-blue" : "ring-1 ring-slate-700"
                    }`}
                  />
                </div>
              ))}
              <div>
                <label className="mb-1 block text-sm text-slate-400">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project..."
                  required
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  className={`w-full rounded-xl bg-slate-800/50 px-4 py-3 text-sm outline-none transition-all resize-none ${
                    focused === "message" ? "ring-2 ring-blue-500 glow-blue" : "ring-1 ring-slate-700"
                  }`}
                />
              </div>
              <Button type="submit" variant="primary" className="w-full">
                {sent ? "Message Sent! ✓" : (
                  <span className="flex items-center gap-2">
                    Send Message <Send size={16} />
                  </span>
                )}
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              { icon: Mail, label: "Email", value: COMPANY.email },
              { icon: Phone, label: "Phone", value: COMPANY.phone },
              { icon: MapPin, label: "Address", value: COMPANY.address },
            ].map((item) => (
              <div key={item.label} className="glass flex items-center gap-4 rounded-xl p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/20">
                  <item.icon className="text-blue-400" size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">{item.label}</p>
                  <p className="text-sm text-white">{item.value}</p>
                </div>
              </div>
            ))}

            <div className="glass overflow-hidden rounded-2xl">
              <iframe
                title="Office Location"
                src="https://maps.google.com/maps?q=Silicon+Valley&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="h-64 w-full border-0 grayscale opacity-80 hover:opacity-100 transition-opacity"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
