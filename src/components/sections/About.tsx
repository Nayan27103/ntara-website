"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { GlassCard } from "@/components/ui/GlassCard";
import { TIMELINE } from "@/lib/data";
import { Target, Eye } from "lucide-react";

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="About Us"
          title="Pioneering Digital Innovation"
          subtitle="We transform ambitious ideas into powerful digital realities through cutting-edge technology."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <GlassCard hover={false}>
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/20">
                  <Target className="text-blue-400" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Our Mission</h3>
                  <p className="mt-2 text-sm text-slate-400">
                    To democratize enterprise-grade AI and technology, empowering businesses of all sizes to innovate and compete in the digital age.
                  </p>
                </div>
              </div>
            </GlassCard>

            <GlassCard hover={false} delay={0.1}>
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/20">
                  <Eye className="text-purple-400" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Our Vision</h3>
                  <p className="mt-2 text-sm text-slate-400">
                    To be the world&apos;s most trusted AI technology partner, shaping the future of how businesses build, scale, and transform.
                  </p>
                </div>
              </div>
            </GlassCard>

            <div className="grid grid-cols-2 gap-4 pt-4 md:grid-cols-4">
              {[
                { value: "500+", label: "Projects Delivered" },
                { value: "98%", label: "Client Satisfaction" },
                { value: "50+", label: "Team Members" },
                { value: "8+", label: "Years Experience" },
              ].map((c) => (
                <AnimatedCounter key={c.label} value={c.value} label={c.label} />
              ))}
            </div>
          </motion.div>

          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-transparent" />
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative mb-8 pl-12"
              >
                <div className="absolute left-2 top-1 h-4 w-4 rounded-full border-2 border-blue-500 bg-blue-500/20 glow-blue" />
                <span className="font-display text-sm font-bold text-blue-400">{item.year}</span>
                <h4 className="mt-1 font-semibold text-white">{item.title}</h4>
                <p className="mt-1 text-sm text-slate-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
