"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TEAM } from "@/lib/data";
import { Share2, Globe, Link2 } from "lucide-react";

export function Team() {
  return (
    <section id="team" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Our Team"
          title="Meet the Experts"
          subtitle="Brilliant minds driving innovation at NTara Technology."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group glass overflow-hidden rounded-2xl text-center transition-all hover:glow-purple"
            >
              <div className="relative mx-auto mt-6 h-24 w-24 overflow-hidden rounded-full border-2 border-blue-500/30 group-hover:border-purple-500/50 transition-colors">
                <Image src={member.image} alt={member.name} fill className="object-cover" />
              </div>
              <motion.div className="p-6">
                <h3 className="font-semibold text-white">{member.name}</h3>
                <p className="mt-1 text-sm text-blue-400">{member.role}</p>
                <div className="mt-4 flex justify-center gap-3 opacity-0 transition-opacity group-hover:opacity-100">
                  {[Share2, Globe, Link2].map((Icon, j) => (
                    <a key={j} href="#" className="text-slate-400 hover:text-blue-400" data-cursor>
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
