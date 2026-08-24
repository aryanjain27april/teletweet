import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./logo";
import { solutions } from "@/lib/content";
import { site } from "@/lib/site";

const quickLinks = [
  { label: "Why Us", href: "#why-us" },
  { label: "Use Cases", href: "#industries" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Get a Demo", href: "#demo" },
];

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="container-tight grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo light />
          <p className="max-w-xs text-sm leading-relaxed text-white/60">
            Empowering businesses with enterprise-grade communication.
            Connect, engage, and grow on reliable infrastructure.
          </p>
          <div className="flex items-center gap-2 text-xs text-whatsapp">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-whatsapp opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-whatsapp" />
            </span>
            System Operational
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-white">Our Solutions</h3>
          <ul className="space-y-2.5 text-sm text-white/60">
            {solutions.map((s) => (
              <li key={s.id}>
                <a href={`#solutions`} className="hover:text-white">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2.5 text-sm text-white/60">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-white">Contact Us</h3>
          <ul className="space-y-3 text-sm text-white/60">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-light" />
              <span>
                {site.address.line1}
                <br />
                {site.address.line2}
              </span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-light" />
              <span>
                {site.phonePrimary}
                <br />
                {site.phoneSecondary}
                <br />
                {site.landline}
              </span>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary-light" />
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-tight flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 md:flex-row">
          <p>© 2026 {site.legalName}. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms & Conditions
            </a>
            <a href="#" className="hover:text-white">
              Disclaimer
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}