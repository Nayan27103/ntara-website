"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function Services() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="services" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Services"
          title="What We Build"
          subtitle="End-to-end technology solutions engineered for scale, security, and innovation."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            const isExpanded = expanded === service.id;

            return (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onHoverStart={() => setExpanded(service.id)}
                onHoverEnd={() => setExpanded(null)}
                className="glass group cursor-default rounded-2xl p-6 transition-all duration-500 hover:glow-blue"
              >
                <motion.div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 transition-all group-hover:from-blue-500/40 group-hover:to-purple-500/40"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                >
                  <Icon className="text-blue-400" size={24} />
                </motion.div>

                <h3 className="font-semibold text-white group-hover:gradient-text transition-all">
                  {service.title}
                </h3>

                <AnimatePresence>
                  <motion.p
                    initial={false}
                    animate={{ height: isExpanded ? "auto" : "3rem" }}
                    className="mt-2 overflow-hidden text-sm text-slate-400"
                  >
                    {service.description}
                  </motion.p>
                </AnimatePresence>

                <Link
                  href="/services"
                  className="mt-4 inline-flex items-center gap-1 text-xs text-blue-400 opacity-0 transition-opacity group-hover:opacity-100"
                >
                  Learn more <ArrowRight size={12} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
