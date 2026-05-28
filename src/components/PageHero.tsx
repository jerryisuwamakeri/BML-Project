"use client";

import { motion } from "framer-motion";

interface PageHeroProps {
  label: string;
  title: string;
  subtitle?: string;
}

export default function PageHero({ label, title, subtitle }: PageHeroProps) {
  return (
    <section className="pt-32 pb-16 px-6 border-b border-border bg-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-subtle text-xs uppercase tracking-[0.4em] font-medium block mb-4">
            {label}
          </span>
          <h1
            className="font-black text-fg leading-[0.92] tracking-tight whitespace-pre-line"
            style={{ fontSize: "clamp(2.8rem, 8vw, 5rem)" }}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="text-muted text-base mt-5 max-w-xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
