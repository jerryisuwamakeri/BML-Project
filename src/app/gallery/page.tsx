import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Gallery | BML Solution",
  description: "See our aircraft and automobile detailing work — BML Solution, Abuja.",
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          label="Gallery"
          title={"Results\nSpeak\nLouder."}
          subtitle="A showcase of our aircraft and automobile detailing work."
        />

        <section className="bg-bg">
          <Gallery />
        </section>

        <section className="py-16 px-6 border-t border-border bg-bg">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-muted text-sm max-w-md">
              Interested in seeing your aircraft or vehicle looking this good? Get in touch today.
            </p>
            <Link
              href="/contact"
              className="shrink-0 flex items-center gap-2 text-muted text-sm hover:text-fg transition-colors group"
            >
              Book a service <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
