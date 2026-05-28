"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Plane, Car } from "lucide-react";

type ServiceType = "aircraft" | "automotive" | "";

export default function Contact() {
  const [serviceType, setServiceType] = useState<ServiceType>("");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-surface border border-border px-4 py-3 text-fg text-sm placeholder-subtle focus:outline-none focus:border-fg/40 transition-colors duration-200";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
      {/* Left: info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-muted text-base leading-relaxed mb-8 max-w-md">
          Whether you have a single vehicle, a private jet, or an entire fleet — fill in the form and we'll be in touch within 24 hours.
        </p>

        <div className="space-y-4">
          <a
            href="tel:+2348066465246"
            className="flex items-center gap-4 border border-border px-5 py-4 hover:border-fg/30 transition-colors group"
          >
            <div className="w-9 h-9 border border-border flex items-center justify-center text-muted group-hover:text-fg transition-colors text-base">
              📞
            </div>
            <div>
              <div className="text-subtle text-[10px] uppercase tracking-widest">Call Us</div>
              <div className="text-fg text-sm font-semibold">+234 806 646 5246</div>
            </div>
          </a>

          <a
            href="https://wa.me/2348066465246"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 border border-border px-5 py-4 hover:border-fg/30 transition-colors group"
          >
            <div className="w-9 h-9 border border-border flex items-center justify-center text-muted group-hover:text-fg transition-colors text-base">
              💬
            </div>
            <div>
              <div className="text-subtle text-[10px] uppercase tracking-widest">WhatsApp</div>
              <div className="text-fg text-sm font-semibold">Chat with us directly</div>
            </div>
          </a>

          <div className="flex items-center gap-4 border border-border px-5 py-4">
            <div className="w-9 h-9 border border-border flex items-center justify-center text-muted text-base">
              ✉️
            </div>
            <div>
              <div className="text-subtle text-[10px] uppercase tracking-widest">Email</div>
              <div className="text-fg text-sm font-semibold">info@bmlsolution.com</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right: form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        {submitted ? (
          <div className="border border-border p-10 text-center flex flex-col items-center gap-4">
            <div className="w-12 h-12 border border-border flex items-center justify-center text-fg text-xl">
              ✓
            </div>
            <h3 className="text-fg font-bold text-lg">Message Sent</h3>
            <p className="text-muted text-sm max-w-xs">
              Our team will get back to you within 24 hours.
            </p>
            <button
              onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", email: "", message: "" }); setServiceType(""); }}
              className="mt-2 text-muted text-xs underline underline-offset-4 hover:text-fg transition-colors"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Service type */}
            <div>
              <label className="text-subtle text-[10px] uppercase tracking-widest block mb-3">
                Service Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { key: "aircraft" as ServiceType, label: "Aircraft", icon: <Plane size={14} /> },
                  { key: "automotive" as ServiceType, label: "Automotive", icon: <Car size={14} /> },
                ].map((opt) => (
                  <button
                    type="button"
                    key={opt.key}
                    onClick={() => setServiceType(opt.key)}
                    className={`flex items-center justify-center gap-2 py-3 border text-sm font-medium transition-all duration-200 ${
                      serviceType === opt.key
                        ? "bg-fg border-fg text-bg"
                        : "bg-transparent border-border text-muted hover:border-fg/30 hover:text-fg"
                    }`}
                  >
                    {opt.icon} {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-subtle text-[10px] uppercase tracking-widest block mb-2">Full Name</label>
                <input required type="text" placeholder="Your name" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className="text-subtle text-[10px] uppercase tracking-widest block mb-2">Phone</label>
                <input required type="tel" placeholder="+234..." value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
              </div>
            </div>

            <div>
              <label className="text-subtle text-[10px] uppercase tracking-widest block mb-2">Email</label>
              <input type="email" placeholder="your@email.com" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
            </div>

            <div>
              <label className="text-subtle text-[10px] uppercase tracking-widest block mb-2">Message</label>
              <textarea required rows={4} placeholder="Describe your aircraft / vehicle and the services needed..."
                value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputClass} resize-none`} />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-fg text-bg font-bold text-sm uppercase tracking-widest hover:opacity-80 transition-opacity duration-200 flex items-center justify-center gap-2"
            >
              <Send size={14} />
              Send Message
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
