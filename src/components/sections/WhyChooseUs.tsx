"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WHY_CHOOSE_US } from "@/lib/data";
import { Zap, Shield, Clock, Award } from "lucide-react";

const FEATURES = [
  { icon: Zap, title: "Lightning Fast", desc: "Optimized performance with sub-second load times." },
  { icon: Shield, title: "Enterprise Security", desc: "Bank-grade encryption and compliance standards." },
  { icon: Clock, title: "On-Time Delivery", desc: "Agile methodology ensuring deadlines are met." },
  { icon: Award, title: "Award Winning", desc: "Recognized by industry leaders worldwide." },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Why Choose Us"
          title="The NTara Advantage"
          subtitle="We combine deep technical expertise with business acumen to deliver exceptional results."
        />

        <div className="mb-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {WHY_CHOOSE_US.map((stat, i) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 text-center hover:glow-blue transition-all"
            >
              <p className="font-display text-3xl font-bold gradient-text md:text-4xl">{stat.value}</p>
              <p className="mt-2 text-sm font-medium text-white">{stat.title}</p>
              <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass group rounded-2xl p-6 transition-all hover:glow-purple"
            >
              <f.icon className="mb-4 text-blue-400 transition-colors group-hover:text-purple-400" size={28} />
              <h3 className="font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
