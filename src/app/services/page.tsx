import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Technologies } from "@/components/sections/Technologies";

export const metadata: Metadata = {
  title: "Services",
  description: "AI development, web & mobile apps, cloud, cybersecurity, and more from NTara Technology.",
};

export default function ServicesPage() {
  return (
    <PageLayout
      title="Our Services"
      subtitle="Comprehensive technology solutions engineered for your success."
    >
      <Services />
      <Technologies />
      <Process />
    </PageLayout>
  );
}
