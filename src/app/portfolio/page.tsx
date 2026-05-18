import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { Portfolio } from "@/components/sections/Portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore NTara Technology's portfolio of AI, cloud, and digital transformation projects.",
};

export default function PortfolioPage() {
  return (
    <PageLayout
      title="Our Portfolio"
      subtitle="Transformative projects that define industry standards."
    >
      <Portfolio />
    </PageLayout>
  );
}
