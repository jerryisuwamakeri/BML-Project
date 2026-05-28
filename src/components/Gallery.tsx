"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const items = [
  { src: "/images/aircraft-exterior.jpg", label: "Aircraft Exterior" },
  { src: "/images/aircraft-interior.jpg", label: "Cabin Interior" },
  { src: "/images/paint-correction.jpg", label: "Paint Correction" },
  { src: "/images/ceramic-coating.jpg", label: "Ceramic Coating" },
  { src: "/images/auto-detail.jpg", label: "Automotive Full Detail" },
  { src: "/images/fleet-service.jpg", label: "Fleet Service" },
  { src: "/images/engine-bay.jpg", label: "Engine Bay" },
  { src: "/images/interior-detail.jpg", label: "Interior Detailing" },
];

export default function Gallery() {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-1 space-y-1 p-1 bg-divider">
      {items.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: i * 0.06 }}
          className="group relative break-inside-avoid overflow-hidden bg-surface cursor-pointer"
        >
          <div className="relative w-full aspect-[4/3]">
            <Image
              src={item.src}
              alt={item.label}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end p-4">
              <span className="text-white/0 group-hover:text-white text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                {item.label}
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
