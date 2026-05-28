import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contact | BML Solution",
  description: "Book a detailing service with BML Solution — Abuja airport.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          label="Contact"
          title={"Ready\nto\nShine?"}
          subtitle="Aircraft or automobile — reach out and we'll get back to you within 24 hours."
        />

        <section className="py-20 px-6 bg-bg border-t border-border">
          <div className="max-w-7xl mx-auto">
            <Contact />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
