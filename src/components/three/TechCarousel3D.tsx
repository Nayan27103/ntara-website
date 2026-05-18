"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TECHNOLOGIES } from "@/lib/data";

export function TechCarousel3D() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <div ref={ref} className="relative overflow-hidden py-8">
      <motion.div
        style={{ x }}
        className="flex flex-wrap justify-center gap-4 perspective-1000"
      >
        {TECHNOLOGIES.map((tech, i) => (
          <motion.div
            key={tech}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.1, rotateY: 10, z: 20 }}
            className="glass group cursor-default rounded-xl px-6 py-4 transition-all duration-300 hover:glow-blue"
          >
            <span className="font-display text-sm font-semibold tracking-wider text-blue-300 group-hover:gradient-text">
              {tech}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
