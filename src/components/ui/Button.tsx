"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
}

export function Button({
  href,
  onClick,
  variant = "primary",
  children,
  className,
  type = "button",
}: ButtonProps) {
  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 text-sm font-semibold transition-all duration-300 overflow-hidden";

  const variants = {
    primary:
      "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]",
    secondary:
      "glass text-white border border-blue-500/30 hover:border-blue-400/60 hover:glow-blue",
    ghost: "text-blue-400 hover:text-blue-300",
  };

  const content = (
  <motion.span
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={cn(base, variants[variant], className)}
      data-cursor
    >
      {children}
    </motion.span>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return (
    <button type={type} onClick={onClick} className="border-0 bg-transparent p-0">
      {content}
    </button>
  );
}
