import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { Blog } from "@/components/sections/Blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Latest insights on AI, cloud computing, and digital transformation from NTara Technology.",
};

export default function BlogPage() {
  return (
    <PageLayout
      title="Blog & Insights"
      subtitle="Stay ahead with expert perspectives on technology and innovation."
    >
      <Blog />
    </PageLayout>
  );
}
