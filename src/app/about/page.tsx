import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import About from "@/components/About";
import WhyUs from "@/components/WhyUs";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About | BML Solution",
  description: "Learn about BML Solution — aircraft and automobile detailing at Nnamdi Azikwe International Airport, Abuja.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          label="About Us"
          title={"Born at\nthe\nAirport."}
          subtitle="Founded to bring world-class detailing standards to Nigeria's aviation and automotive industries."
        />

        <section className="py-20 px-6 bg-bg border-t border-border">
          <div className="max-w-7xl mx-auto">
            <About />
          </div>
        </section>

        <WhyUs />
      </main>
      <Footer />
    </>
  );
}
