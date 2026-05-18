"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { TypingEffect } from "@/components/ui/TypingEffect";
import { useI18n } from "@/components/providers/I18nProvider";
import { COMPANY } from "@/lib/data";
import { ChevronDown } from "lucide-react";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((m) => m.HeroScene),
  { ssr: false, loading: () => <div className="h-full w-full animate-pulse rounded-full bg-blue-500/10" /> }
);

export function Hero() {
  const { t } = useI18n();

  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 pt-24 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-4 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-blue-400"
          >
            {COMPANY.tagline}
          </motion.span>

          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            <span className="gradient-text">{COMPANY.name}</span>
            <br />
            <span className="text-white block min-h-[140px] md:min-h-[240px] lg:min-h-[280px]">
              <TypingEffect
                texts={[
                  "Building the Future with AI",
                  "Enterprise Cloud Solutions",
                  "Next-Gen Digital Products",
                ]}
              />
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg text-slate-400">
            {t("heroSubtitle")}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/contact" variant="primary">
              {t("getStarted")}
            </Button>
            <Button href="/contact" variant="secondary">
              {t("contactUs")}
            </Button>
          </div>

          <div className="mt-12 flex gap-8">
            {[
              { value: "500+", label: "Projects" },
              { value: "98%", label: "Satisfaction" },
              { value: "50+", label: "Experts" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-bold gradient-text">{stat.value}</p>
                <p className="text-xs text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, -20, 0] }}
          transition={{ 
            opacity: { duration: 1, delay: 0.5 },
            scale: { duration: 1, delay: 0.5 },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }
          }}
          className="relative flex items-center justify-center h-[400px] lg:h-[600px]"
        >
          <div className="relative w-full h-full max-w-[350px] max-h-[350px] sm:max-w-[450px] sm:max-h-[450px] lg:max-w-[600px] lg:max-h-[600px] mx-auto drop-shadow-[0_0_60px_rgba(59,130,246,0.25)]">
            <Image
              src="/hero-logo.png"
              alt="NTara Technology 3D Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-blue-400"
      >
        <ChevronDown size={28} />
      </motion.a>
    </section>
  );
}
