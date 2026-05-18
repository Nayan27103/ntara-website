"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { motion } from "framer-motion";
import { Users, FolderKanban, DollarSign, Activity, TrendingUp, Bell } from "lucide-react";

const STATS = [
  { label: "Total Clients", value: "248", change: "+12%", icon: Users },
  { label: "Active Projects", value: "42", change: "+5%", icon: FolderKanban },
  { label: "Revenue", value: "$1.2M", change: "+18%", icon: DollarSign },
  { label: "Uptime", value: "99.9%", change: "Stable", icon: Activity },
];

export default function AdminPage() {
  return (
    <PageLayout
      title="Admin Dashboard"
      subtitle="Concept UI — manage your NTara Technology operations."
    >
      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between">
            <p className="text-sm text-slate-400">Welcome back, Admin</p>
            <button className="glass flex items-center gap-2 rounded-lg px-4 py-2 text-sm">
              <Bell size={16} /> Notifications
            </button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 hover:glow-blue transition-all"
              >
                <div className="flex items-center justify-between">
                  <stat.icon className="text-blue-400" size={24} />
                  <span className="text-xs text-green-400">{stat.change}</span>
                </div>
                <p className="mt-4 font-display text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-slate-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="glass rounded-2xl p-6">
              <h3 className="flex items-center gap-2 font-semibold text-white">
                <TrendingUp size={18} className="text-blue-400" /> Revenue Overview
              </h3>
              <div className="mt-6 flex items-end gap-2 h-40">
                {[40, 65, 45, 80, 60, 90, 75].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-purple-500 opacity-80"
                  />
                ))}
              </div>
            </div>
            <div className="glass rounded-2xl p-6">
              <h3 className="font-semibold text-white mb-4">Recent Activity</h3>
              {[
                "New client onboarded — TechVentures",
                "Project NeuralFlow deployed to production",
                "Security audit completed for CloudNine",
                "Team member Maya promoted to CTO",
              ].map((activity, i) => (
                <div key={i} className="flex items-center gap-3 border-b border-slate-800 py-3 last:border-0">
                  <div className="h-2 w-2 rounded-full bg-blue-500" />
                  <p className="text-sm text-slate-400">{activity}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
