"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRICING_PLANS } from "@/lib/data";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Pricing"
          title="Plans That Scale With You"
          subtitle="Transparent pricing with no hidden fees. Choose the plan that fits your ambitions."
        />

        <div className="mb-12 flex items-center justify-center gap-4">
          <span className={`text-sm ${!yearly ? "text-white" : "text-slate-500"}`}>Monthly</span>
          <button
            onClick={() => setYearly(!yearly)}
            className="relative h-7 w-14 rounded-full bg-slate-700 transition-colors"
            data-cursor
          >
            <motion.div
              animate={{ x: yearly ? 28 : 4 }}
              className="absolute top-1 h-5 w-5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
            />
          </button>
          <span className={`text-sm ${yearly ? "text-white" : "text-slate-500"}`}>
            Yearly <span className="text-green-400 text-xs">(Save 17%)</span>
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`relative rounded-2xl p-8 transition-all ${
                plan.highlighted
                  ? "bg-gradient-to-b from-blue-600/20 to-purple-600/20 border border-blue-500/50 glow-blue scale-105"
                  : "glass hover:glow-blue"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-1 text-xs font-semibold">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-xl font-bold text-white">{plan.name}</h3>
              <div className="mt-4">
                <span className="font-display text-4xl font-bold gradient-text">
                  ${yearly ? Math.round(plan.yearly / 12) : plan.monthly}
                </span>
                <span className="text-slate-400">/mo</span>
              </div>
              <ul className="mt-8 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                    <Check size={16} className="text-blue-400 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button
                  href="/contact"
                  variant={plan.highlighted ? "primary" : "secondary"}
                  className="w-full"
                >
                  Get Started
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
