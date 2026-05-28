"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function About() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
      {/* Left: copy */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="text-muted text-base leading-relaxed mb-5">
          BML Solution was founded with a singular mission: to bring world-class detailing standards to Nigeria's aviation and automotive industries. Stationed at the FAAN Mechanical Workshop Yard inside Nnamdi Azikwe International Airport, Abuja, we are uniquely positioned to serve aircraft operators, private jet owners, and vehicle fleets.
        </p>
        <p className="text-muted text-base leading-relaxed mb-10">
          Our team of certified technicians combines deep industry knowledge with a passion for perfection. Whether it's a narrow-body commercial aircraft or a luxury SUV, we treat every job as a showcase of our craft.
        </p>

        <div className="space-y-5">
          {[
            {
              icon: <MapPin size={15} />,
              label: "Address",
              value: "FAAN Mechanical Workshop Yard, opposite Pilgrims Terminal, Nnamdi Azikwe International Airport, Abuja.",
            },
            {
              icon: <Clock size={15} />,
              label: "Hours",
              value: "Monday – Saturday: 7:00 AM – 7:00 PM",
            },
            {
              icon: <Phone size={15} />,
              label: "Phone",
              value: "+234 806 646 5246",
            },
            {
              icon: <Mail size={15} />,
              label: "Email",
              value: "info@bmlsolution.com",
            },
          ].map((row) => (
            <div key={row.label} className="flex gap-4 items-start border-b border-border pb-5">
              <div className="text-subtle mt-0.5 shrink-0">{row.icon}</div>
              <div>
                <div className="text-subtle text-[10px] uppercase tracking-widest mb-0.5">{row.label}</div>
                <div className="text-fg text-sm">{row.value}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Right: Map + callouts */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="flex flex-col gap-5"
      >
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-surface border border-border">
          <iframe
            title="BML Solution Location"
            src="https://maps.google.com/maps?q=Nnamdi+Azikwe+International+Airport+Abuja+Nigeria&t=&z=14&ie=UTF8&iwloc=&output=embed"
            className="absolute inset-0 w-full h-full dark:[filter:invert(90%)_hue-rotate(180deg)_grayscale(1)_contrast(0.9)]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute bottom-3 left-3 bg-bg/90 border border-border px-3 py-2 flex items-center gap-2">
            <MapPin size={12} className="text-muted" />
            <span className="text-muted text-xs">Nnamdi Azikwe Int'l Airport, Abuja</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px bg-divider">
          {[
            { value: "Aviation", label: "Grade Products" },
            { value: "FAAN", label: "Approved Location" },
            { value: "Zero", label: "Compromise Policy" },
            { value: "100%", label: "Client Satisfaction" },
          ].map((item) => (
            <div key={item.label} className="bg-bg px-6 py-5 text-center hover:bg-surface transition-colors">
              <div className="text-fg font-black text-lg">{item.value}</div>
              <div className="text-subtle text-[10px] uppercase tracking-wider mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
