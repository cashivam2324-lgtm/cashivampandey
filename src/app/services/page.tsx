import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { firm, services } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Services | ${firm.fullName}`,
  description: `Tax, GST, company registration, audit, accounting and legal services offered by ${firm.fullName}.`,
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <Reveal>
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-copper uppercase">
              What we do
            </p>
            <h1 className="mt-5 max-w-2xl text-4xl leading-tight font-medium tracking-tight text-balance sm:text-5xl">
              Services covering the full lifecycle of a business
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Every engagement starts with a straight forward assessment of
              what needs filing, registering or reviewing, then a fixed scope
              before any work begins.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={Math.min(i, 5) * 0.04}>
              <ServiceCard service={service} detailed />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Not sure what you need?"
              title="Tell us the situation, we'll tell you what applies"
              className="[&_p]:text-ink-foreground/70"
            />
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-copper text-copper-foreground hover:bg-copper/90">
              <a href={`tel:${firm.phones[0].tel}`}>
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/20 bg-transparent text-ink-foreground hover:bg-white/10 hover:text-ink-foreground"
            >
              <a
                href={`https://wa.me/${firm.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
