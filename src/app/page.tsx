import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyUs from "@/components/WhyUs";
import Footer from "@/components/Footer";
import { Plane, Car, Sparkles, ArrowRight } from "lucide-react";

const serviceTeaser = [
  {
    icon: <Plane size={22} />,
    title: "Aircraft Detailing",
    desc: "Exterior wash, interior deep-clean, and paint protection for all aircraft types.",
  },
  {
    icon: <Car size={22} />,
    title: "Automotive Detailing",
    desc: "Full detail, paint correction, and ceramic coating for cars, SUVs, and fleets.",
  },
  {
    icon: <Sparkles size={22} />,
    title: "Specialty Services",
    desc: "Custom work for high-value assets — because some vehicles deserve more.",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* Services teaser */}
        <section className="py-24 px-6 bg-bg border-t border-border">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="text-subtle text-xs uppercase tracking-[0.4em] font-medium block mb-3">
                  What We Do
                </span>
                <h2 className="text-4xl md:text-5xl font-black text-fg leading-tight">
                  Two Industries.<br />One Standard.
                </h2>
              </div>
              <Link
                href="/services"
                className="flex items-center gap-2 text-muted text-sm hover:text-fg transition-colors group shrink-0"
              >
                See all services
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-divider">
              {serviceTeaser.map((s) => (
                <div key={s.title} className="bg-bg p-8 hover:bg-surface transition-colors group">
                  <div className="text-subtle mb-5 group-hover:text-muted transition-colors">{s.icon}</div>
                  <h3 className="text-fg font-bold text-lg mb-3">{s.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <WhyUs />

        {/* Inverted CTA strip — always high-contrast regardless of mode */}
        <section className="py-24 px-6 bg-inv-bg">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2
                className="font-black text-inv-fg leading-tight"
                style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}
              >
                Ready to Book<br />a Service?
              </h2>
              <p className="text-inv-fg/50 text-base mt-3 max-w-sm">
                We're stationed at Nnamdi Azikwe International Airport, Abuja. Let's talk.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 px-10 py-5 bg-inv-fg text-inv-bg font-bold text-sm uppercase tracking-widest hover:opacity-80 transition-opacity duration-200 flex items-center gap-3"
            >
              Get in Touch <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
