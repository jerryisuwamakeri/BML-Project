"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Contact & Schedule",
    desc: "Reach out via phone, WhatsApp, or our booking form. We discuss your aircraft or vehicle and confirm a time.",
  },
  {
    number: "02",
    title: "Inspection",
    desc: "Our technicians conduct a pre-service inspection to identify areas needing special attention.",
  },
  {
    number: "03",
    title: "Expert Detailing",
    desc: "We work with aviation-approved and automotive-grade products, applying proven techniques for a flawless result.",
  },
  {
    number: "04",
    title: "Quality Check",
    desc: "A final quality inspection before handover — gleaming, fresh, and exactly as promised.",
  },
];

export default function Process() {
  return (
    <section className="py-24 px-6 bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-subtle text-xs uppercase tracking-[0.4em] font-medium">How It Works</span>
          <h2 className="text-4xl md:text-5xl font-black text-fg mt-4">
            Simple. Seamless.<br />Superior.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-divider">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-surface p-8 hover:bg-bg transition-colors duration-200"
            >
              <div className="text-border font-black text-5xl mb-6 leading-none select-none">{step.number}</div>
              <h3 className="text-fg font-bold text-base mb-3">{step.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
