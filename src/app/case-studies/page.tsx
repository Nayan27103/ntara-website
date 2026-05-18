import type { Metadata } from "next";
import Image from "next/image";
import { PageLayout } from "@/components/layout/PageLayout";
import { PORTFOLIO } from "@/lib/data";
import { GlassCard } from "@/components/ui/GlassCard";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "In-depth case studies showcasing NTara Technology's impact across industries.",
};

export default function CaseStudiesPage() {
  return (
    <PageLayout
      title="Case Studies"
      subtitle="Real results from real partnerships."
    >
      <section className="section-padding">
        <div className="mx-auto max-w-7xl space-y-12">
          {PORTFOLIO.map((project, i) => (
            <GlassCard key={project.id} delay={i * 0.1} className="overflow-hidden !p-0">
              <div className="grid md:grid-cols-2">
                <div className="relative h-64 md:h-auto min-h-[250px]">
                  <Image src={project.image} alt={project.title} fill className="object-cover" />
                </div>
                <div className="p-8">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                    {project.category}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-white">{project.title}</h2>
                  <p className="mt-4 text-slate-400">{project.description}</p>
                  <div className="mt-6 grid grid-cols-3 gap-4">
                    {["+340% ROI", "6mo Delivery", "99.9% Uptime"].map((m) => (
                      <div key={m} className="text-center">
                        <p className="font-display text-lg font-bold gradient-text">{m.split(" ")[0]}</p>
                        <p className="text-xs text-slate-500">{m.split(" ").slice(1).join(" ")}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
