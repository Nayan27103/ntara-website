import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { About } from "@/components/sections/About";
import { Team } from "@/components/sections/Team";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about NTara Technology's mission, vision, and the team behind our innovation.",
};

export default function AboutPage() {
  return (
    <PageLayout
      title="About NTara Technology"
      subtitle="Pioneering the future of AI and enterprise technology since 2018."
    >
      <About />
      <WhyChooseUs />
      <Team />
    </PageLayout>
  );
}
