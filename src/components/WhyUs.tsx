"use client";

import { motion } from "framer-motion";
import { Award, Clock, CheckCircle, Users, MapPin, Wrench } from "lucide-react";

const pillars = [
  {
    icon: <Award size={20} />,
    title: "Aviation-Grade Standards",
    desc: "We follow strict FAAN and international aviation protocols for every aircraft we service — no shortcuts, no compromises.",
  },
  {
    icon: <CheckCircle size={20} />,
    title: "Certified Products Only",
    desc: "We exclusively use aviation-approved and automotive-grade chemicals — safe for every surface, every time.",
  },
  {
    icon: <Clock size={20} />,
    title: "On-Time Delivery",
    desc: "We understand aircraft turnaround schedules are critical. We work fast without sacrificing quality.",
  },
  {
    icon: <Wrench size={20} />,
    title: "Trained Technicians",
    desc: "Our team is rigorously trained in both aviation and automotive detailing, ensuring expert-level results.",
  },
  {
    icon: <MapPin size={20} />,
    title: "On-Site at the Airport",
    desc: "Located at Nnamdi Azikwe International Airport — no transport, no delay. We come to your aircraft.",
  },
  {
    icon: <Users size={20} />,
    title: "Trusted by Operators",
    desc: "Airline operators, private jet owners, and corporate fleets across Nigeria trust BML Solution.",
  },
];

export default function WhyUs() {
  return (
    <section className="py-24 px-6 bg-bg border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
          >
            <span className="text-subtle text-xs uppercase tracking-[0.4em] font-medium">
              Why BML Solution
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-fg mt-4 mb-6 leading-tight">
              Quality Is<br />Non-Negotiable.
            </h2>
            <p className="text-muted text-sm leading-relaxed max-w-sm">
              We operate where aviation lives. Our proximity to the airport, strict standards, and experienced team make us the premier detailing choice in Abuja.
            </p>
          </motion.div>

          {/* Right grid */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-px bg-divider">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="bg-bg p-6 hover:bg-surface transition-colors duration-200"
              >
                <div className="text-subtle mb-3">{p.icon}</div>
                <h3 className="text-fg font-semibold text-sm mb-2">{p.title}</h3>
                <p className="text-muted text-xs leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
