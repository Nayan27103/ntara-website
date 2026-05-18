"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/data";
import { Quote } from "lucide-react";

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const testimonial = TESTIMONIALS[current];

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          label="Testimonials"
          title="What Clients Say"
          subtitle="Trusted by industry leaders worldwide."
        />

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="glass-strong rounded-3xl p-8 md:p-12 text-center"
            >
              <Quote className="mx-auto mb-6 text-blue-500/40" size={40} />
              <p className="text-lg text-slate-300 italic md:text-xl">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="mt-8 flex items-center justify-center gap-4">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-blue-500/50"
                >
                  <Image src={testimonial.avatar} alt={testimonial.name} fill className="object-cover" />
                </motion.div>
                <div className="text-left">
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-slate-400">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex justify-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all ${
                  i === current ? "w-8 bg-blue-500" : "w-2 bg-slate-600"
                }`}
                data-cursor
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
