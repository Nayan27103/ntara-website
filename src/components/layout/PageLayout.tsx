"use client";

import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ParticleBackground } from "@/components/effects/ParticleBackground";
import { GradientOrbs } from "@/components/effects/GradientOrbs";
import { motion } from "framer-motion";

interface PageLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export function PageLayout({ children, title, subtitle }: PageLayoutProps) {
  return (
    <main className="relative min-h-screen">
      <ParticleBackground />
      <GradientOrbs />
      <Navbar />
      {title && (
        <section className="relative pt-32 pb-16 px-6">
          <div className="mx-auto max-w-7xl text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-4xl font-bold gradient-text md:text-6xl"
            >
              {title}
            </motion.h1>
            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mx-auto mt-4 max-w-2xl text-lg text-slate-400"
              >
                {subtitle}
              </motion.p>
            )}
            <motion.div
              className="neon-line mx-auto mt-6 w-24"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.4 }}
            />
          </div>
        </section>
      )}
      <div className="relative z-10">{children}</div>
      <Footer />
    </main>
  );
}
