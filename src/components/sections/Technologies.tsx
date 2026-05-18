"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechCarousel3D } from "@/components/three/TechCarousel3D";

export function Technologies() {
  return (
    <section id="technologies" className="section-padding relative overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Tech Stack"
          title="Technologies We Master"
          subtitle="Cutting-edge tools and frameworks powering world-class solutions."
        />
        <TechCarousel3D />
      </div>
    </section>
  );
}
