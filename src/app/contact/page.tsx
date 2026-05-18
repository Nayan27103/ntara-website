import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with NTara Technology for your next AI or digital transformation project.",
};

export default function ContactPage() {
  return (
    <PageLayout
      title="Contact Us"
      subtitle="Let's discuss how we can transform your business."
    >
      <Contact />
    </PageLayout>
  );
}
