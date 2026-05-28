"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex flex-col items-center justify-center overflow-hidden bg-black">
      {/* Background image — always dark, text always white */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span className="inline-block text-white/50 text-[10px] uppercase tracking-[0.4em] font-medium mb-6 md:mb-8">
            Aircraft &amp; Automobile Detailing
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-black text-white leading-[0.92] tracking-tighter mb-6 md:mb-8"
          style={{ fontSize: "clamp(2.4rem, 10vw, 6.25rem)" }}
        >
          Perfection
          <br />
          In Every
          <br />
          <span className="text-white/30">Detail.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="text-white/60 text-sm md:text-lg max-w-lg mx-auto mb-8 md:mb-10 leading-relaxed px-2"
        >
          Premium detailing for aircraft and automobiles.
          Where precision meets uncompromising standards.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Link
            href="/contact"
            className="px-7 py-3.5 bg-white text-black font-bold text-xs uppercase tracking-widest rounded hover:bg-white/90 transition-all duration-200"
          >
            Book a Service
          </Link>
          <Link
            href="/services"
            className="px-7 py-3.5 border border-white/30 text-white font-medium text-xs uppercase tracking-widest rounded hover:border-white/60 hover:bg-white/5 transition-all duration-200"
          >
            Our Services
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-14 md:mt-20 flex flex-wrap justify-center gap-8 md:gap-20"
        >
          {[
            { value: "100+", label: "Aircraft Detailed" },
            { value: "5,000+", label: "Vehicles Serviced" },
            { value: "10+", label: "Years Experience" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl md:text-4xl font-black text-white">{s.value}</div>
              <div className="text-white/35 text-[9px] md:text-[10px] uppercase tracking-[0.3em] mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/30"
      >
        <span className="text-[9px] uppercase tracking-widest">Scroll</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ChevronDown size={15} />
        </motion.div>
      </motion.div>
    </section>
  );
}
