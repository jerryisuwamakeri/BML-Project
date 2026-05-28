import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Services | BML Solution",
  description: "Aircraft and automobile detailing services — BML Solution, Abuja.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          label="Services"
          title={"Aircraft &\nAutomotive\nDetailing."}
          subtitle="From the tarmac to the street — the same obsessive attention to detail on every surface we touch."
        />

        <section className="bg-bg">
          <Services />
        </section>

        <Process />

        <section className="py-20 px-6 bg-bg border-t border-border">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-muted text-base max-w-md">
              Not sure which service you need? Contact us and we'll recommend the right package for your aircraft or vehicle.
            </p>
            <Link
              href="/contact"
              className="shrink-0 flex items-center gap-2 px-8 py-4 bg-fg text-bg font-bold text-sm uppercase tracking-widest hover:opacity-80 transition-opacity"
            >
              Book a Service <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
