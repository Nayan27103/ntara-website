import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { GlassCard } from "@/components/ui/GlassCard";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using NTara Technology services and website.",
};

export default function TermsPage() {
  const sections = [
    {
      title: "Acceptance of Terms",
      content:
        "By accessing and using NTara Technology's website and services, you agree to be bound by these Terms and Conditions.",
    },
    {
      title: "Services",
      content:
        "NTara Technology provides technology consulting, development, and related services. Specific terms for each engagement are outlined in individual service agreements.",
    },
    {
      title: "Intellectual Property",
      content:
        "All content on this website, including logos, designs, and code, is the property of NTara Technology unless otherwise stated. Client deliverables are governed by project agreements.",
    },
    {
      title: "Limitation of Liability",
      content:
        "NTara Technology shall not be liable for indirect, incidental, or consequential damages arising from the use of our services or website.",
    },
  ];

  return (
    <PageLayout title="Terms & Conditions" subtitle="Last updated: May 2026">
      <section className="section-padding">
        <div className="mx-auto max-w-3xl space-y-6">
          {sections.map((s, i) => (
            <GlassCard key={s.title} delay={i * 0.1}>
              <h2 className="font-semibold text-white text-lg">{s.title}</h2>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">{s.content}</p>
            </GlassCard>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
