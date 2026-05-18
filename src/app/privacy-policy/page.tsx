import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { GlassCard } from "@/components/ui/GlassCard";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "NTara Technology privacy policy and data protection practices.",
};

export default function PrivacyPolicyPage() {
  const sections = [
    {
      title: "Information We Collect",
      content:
        "We collect information you provide directly, such as name, email, and project details when you contact us. We also collect usage data through cookies and analytics to improve our services.",
    },
    {
      title: "How We Use Your Information",
      content:
        "Your information is used to provide services, communicate with you, improve our website, and comply with legal obligations. We never sell your personal data to third parties.",
    },
    {
      title: "Data Security",
      content:
        "We implement industry-standard security measures including encryption, access controls, and regular security audits to protect your information.",
    },
    {
      title: "Your Rights",
      content:
        "You have the right to access, correct, or delete your personal data. Contact us at hello@ntaratech.com to exercise these rights.",
    },
  ];

  return (
    <PageLayout title="Privacy Policy" subtitle="Last updated: May 2026">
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
