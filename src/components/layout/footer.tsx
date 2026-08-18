import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { CaIndiaBadge } from "@/components/ca-india-badge";
import { firm, navLinks, services } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ink text-ink-foreground">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <BrandMark variant="chip" className="h-9" />
              <span className="font-heading text-base font-medium tracking-tight">
                {firm.name}
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-foreground/70">
              {firm.description}
            </p>
            <p className="mt-4 font-mono text-xs tracking-wider text-ink-foreground/50 uppercase">
              Established {firm.founded}
            </p>
            <CaIndiaBadge dark className="mt-5" />
          </div>

          <div>
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-ink-foreground/50 uppercase">
              Firm
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ink-foreground/75 transition-colors hover:text-ink-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-ink-foreground/50 uppercase">
              Services
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link
                    href="/services"
                    className="text-ink-foreground/75 transition-colors hover:text-ink-foreground"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-ink-foreground/50 uppercase">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm text-ink-foreground/75">
              {firm.phones.map((phone) => (
                <li key={phone.tel}>
                  <a
                    href={`tel:${phone.tel}`}
                    className="flex items-center gap-2 transition-colors hover:text-ink-foreground"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-copper" />
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${firm.email}`}
                  className="flex items-center gap-2 break-all transition-colors hover:text-ink-foreground"
                >
                  <Mail className="h-4 w-4 shrink-0 text-copper" />
                  {firm.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${firm.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-ink-foreground"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-copper" />
                  WhatsApp us
                </a>
              </li>
              <li className="flex items-start gap-2 text-ink-foreground/50">
                <MapPin className="h-4 w-4 shrink-0 translate-y-0.5 text-copper/70" />
                India
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center gap-6 border-t border-white/10 pt-8 sm:flex-row sm:justify-between">
          <p className="font-mono text-xs text-ink-foreground/50">
            © {year} {firm.fullName}. All rights reserved.
          </p>
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 p-2.5 shadow-sm">
            <BrandMark className="h-full w-full" />
          </span>
        </div>
      </div>
    </footer>
  );
}
