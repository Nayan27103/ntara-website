"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BLOG_POSTS } from "@/lib/data";
import { Search, ArrowRight } from "lucide-react";

const CATEGORIES = ["All", ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];

export function Blog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = BLOG_POSTS.filter((post) => {
    const matchCat = category === "All" || post.category === category;
    const matchSearch =
      search === "" ||
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <section id="blog" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Blog"
          title="Insights & Innovation"
          subtitle="Stay ahead with the latest trends in AI, cloud, and digital transformation."
        />

        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-full glass py-2 pl-10 pr-4 text-sm outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs transition-all ${
                  category === cat
                    ? "bg-blue-600 text-white"
                    : "glass text-slate-400 hover:text-white"
                }`}
                data-cursor
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {filtered.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group glass overflow-hidden rounded-2xl transition-all hover:glow-blue"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="text-blue-400">{post.category}</span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>
                <h3 className="mt-2 font-semibold text-white group-hover:gradient-text transition-all">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-slate-400 line-clamp-2">{post.excerpt}</p>
                <Link
                  href="/blog"
                  className="mt-4 inline-flex items-center gap-1 text-sm text-blue-400"
                >
                  Read more <ArrowRight size={14} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
        </div>
    </section>
  );
}
