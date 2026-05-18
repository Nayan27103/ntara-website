import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { Pricing } from "@/components/sections/Pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Transparent pricing plans for AI development, cloud, and enterprise technology services.",
};

export default function PricingPage() {
  return (
    <PageLayout
      title="Pricing Plans"
      subtitle="Choose the plan that scales with your ambitions."
    >
      <Pricing />
    </PageLayout>
  );
}
