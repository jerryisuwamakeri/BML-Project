"use client";

import { motion } from "framer-motion";
import { Plane, Car, Sparkles, Shield, Droplets, Wind } from "lucide-react";

const services = [
  {
    icon: <Plane size={24} />,
    title: "Aircraft Exterior Wash",
    desc: "Full exterior wash using aviation-approved chemicals. Safe for all aircraft types — from private jets to commercial airliners.",
    tag: "Aviation",
  },
  {
    icon: <Sparkles size={24} />,
    title: "Aircraft Interior Detailing",
    desc: "Deep-clean and sanitize cabin interiors including seats, carpets, galleys, lavatories, and overhead bins.",
    tag: "Aviation",
  },
  {
    icon: <Shield size={24} />,
    title: "Aircraft Paint Protection",
    desc: "Apply protective coatings and waxes to preserve the fuselage finish and guard against UV, rain, and environmental damage.",
    tag: "Aviation",
  },
  {
    icon: <Car size={24} />,
    title: "Automotive Full Detail",
    desc: "Complete interior and exterior detailing — wash, clay bar, polish, wax, and deep interior clean for cars, SUVs, and trucks.",
    tag: "Automotive",
  },
  {
    icon: <Droplets size={24} />,
    title: "Paint Correction",
    desc: "Multi-stage machine polishing to remove swirls, scratches, and oxidation, restoring paintwork to showroom condition.",
    tag: "Automotive",
  },
  {
    icon: <Wind size={24} />,
    title: "Ceramic Coating",
    desc: "Professional nano-ceramic coating that bonds to the paint surface, delivering years of protection and lasting gloss.",
    tag: "Automotive",
  },
];

export default function Services() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-divider">
      {services.map((s, i) => (
        <motion.div
          key={s.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.07 }}
          className="group bg-bg p-8 hover:bg-surface transition-colors duration-300 flex flex-col gap-4"
        >
          <div className="flex items-start justify-between">
            <div className="text-muted group-hover:text-fg transition-colors duration-300">
              {s.icon}
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold border border-border px-2 py-0.5 rounded text-subtle">
              {s.tag}
            </span>
          </div>
          <h3 className="text-fg font-bold text-lg leading-snug">{s.title}</h3>
          <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}
