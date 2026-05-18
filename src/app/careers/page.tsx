import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { GlassCard } from "@/components/ui/GlassCard";
import { CAREERS } from "@/lib/data";
import { MapPin, Clock, Building2 } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join NTara Technology and help build the future of AI and enterprise technology.",
};

export default function CareersPage() {
  return (
    <PageLayout
      title="Join Our Team"
      subtitle="Build the future with brilliant minds at NTara Technology."
    >
      <section className="section-padding">
        <div className="mx-auto max-w-4xl space-y-6">
          {CAREERS.map((job, i) => (
            <GlassCard key={job.title} delay={i * 0.1}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-semibold text-white text-lg">{job.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-400">
                    <span className="flex items-center gap-1">
                      <Building2 size={14} /> {job.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} /> {job.type}
                    </span>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity shrink-0"
                >
                  Apply Now
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
