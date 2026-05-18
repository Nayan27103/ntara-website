"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Share2, Globe, Link2, Mail, MessageCircle } from "lucide-react";
import { COMPANY, NAV_LINKS } from "@/lib/data";

const SOCIAL = [
  { icon: Share2, href: "#", label: "Social" },
  { icon: Globe, href: "#", label: "Website" },
  { icon: Link2, href: "#", label: "Links" },
  { icon: MessageCircle, href: "#", label: "Chat" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-blue-500/10 bg-slate-950/50">
      <div className="neon-line" />
      <div className="section-padding mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="font-display text-2xl font-bold gradient-text">
              {COMPANY.name}
            </Link>
            <p className="mt-4 text-sm text-slate-400">{COMPANY.tagline}</p>
            <p className="mt-2 text-sm text-slate-500">{COMPANY.address}</p>
            <div className="mt-6 flex gap-3">
              {SOCIAL.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.2, y: -2 }}
                  className="flex h-9 w-9 items-center justify-center rounded-lg glass text-slate-400 hover:text-blue-400 hover:glow-blue"
                  aria-label={label}
                  data-cursor
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white">Services</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {["AI Development", "Cloud Solutions", "Cybersecurity", "SaaS Development"].map((s) => (
                <li key={s}>
                  <Link href="/services" className="hover:text-blue-400 transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white">Newsletter</h4>
            <p className="mb-4 text-sm text-slate-400">Stay updated with the latest in AI & tech.</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 rounded-lg glass px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm hover:bg-blue-500 transition-colors"
                data-cursor
              >
                <Mail size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="neon-line my-8" />

        <div className="flex flex-col items-center justify-between gap-4 text-sm text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-blue-400 transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
