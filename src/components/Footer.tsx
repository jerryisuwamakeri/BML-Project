import Link from "next/link";

const footerLinks = {
  Services: [
    { label: "Aircraft Exterior Wash", href: "/services" },
    { label: "Aircraft Interior Detail", href: "/services" },
    { label: "Paint Protection", href: "/services" },
    { label: "Automotive Full Detail", href: "/services" },
    { label: "Paint Correction", href: "/services" },
    { label: "Ceramic Coating", href: "/services" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-bg border-t border-border">
      {/* CTA strip — always inverted for visual contrast */}
      <div className="border-b border-border py-12 px-6 bg-inv-bg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-inv-fg font-black text-2xl md:text-3xl">Ready to Book?</h3>
            <p className="text-inv-fg/50 text-sm mt-1">Aircraft or automobile — we're at the airport.</p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 px-8 py-4 bg-inv-fg text-inv-bg font-bold text-sm uppercase tracking-widest hover:opacity-80 transition-opacity duration-200"
          >
            Contact Us
          </Link>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-1">
          <Link href="/" className="flex items-center gap-2.5 mb-5">
            <div className="w-7 h-7 rounded-full bg-fg flex items-center justify-center">
              <span className="text-bg font-black text-xs">B</span>
            </div>
            <span className="font-bold text-base tracking-wider text-fg">
              BML<span className="text-muted"> SOLUTION</span>
            </span>
          </Link>
          <p className="text-muted text-sm leading-relaxed">
            Premium aircraft and automobile detailing. Nnamdi Azikwe International Airport, Abuja.
          </p>
        </div>

        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h4 className="text-subtle font-medium text-[10px] uppercase tracking-[0.3em] mb-5">{title}</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-muted text-sm hover:text-fg transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border-subtle px-6 py-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-subtle text-xs">
          <span>© {year} BML Solution. All rights reserved.</span>
          <span className="text-center">
            FAAN Mechanical Workshop Yard · Opposite Pilgrims Terminal · Nnamdi Azikwe International Airport · Abuja
          </span>
        </div>
      </div>
    </footer>
  );
}
