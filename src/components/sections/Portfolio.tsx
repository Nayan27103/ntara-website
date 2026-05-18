"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PORTFOLIO } from "@/lib/data";
import { ExternalLink } from "lucide-react";

const CATEGORIES = ["All", ...Array.from(new Set(PORTFOLIO.map((p) => p.category)))];

export function Portfolio() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Portfolio"
          title="Our Latest Work"
          subtitle="Showcasing transformative projects that define industry standards."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-5 py-2 text-sm transition-all ${
                filter === cat
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white glow-blue"
                  : "glass text-slate-400 hover:text-white"
              }`}
              data-cursor
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl glass"
                style={{ perspective: 1000 }}
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-80" />
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                    {project.category}
                  </span>
                  <h3 className="mt-1 font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{project.description}</p>
                  <button className="mt-4 flex items-center gap-1 text-sm text-blue-400 opacity-0 transition-opacity group-hover:opacity-100">
                    View Case Study <ExternalLink size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
