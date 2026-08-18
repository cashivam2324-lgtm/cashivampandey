import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { firm } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Contact | ${firm.fullName}`,
  description: `Call, WhatsApp or email ${firm.fullName} to book a consultation.`,
};

const faqs = [
  {
    q: "What documents do I need for income tax return filing?",
    a: "Generally your PAN, Aadhaar, Form 16 (for salaried income), bank statements, and details of any other income or investments. We'll confirm the exact list once we know your income sources.",
  },
  {
    q: "How long does company registration take?",
    a: "A Private Limited or LLP incorporation typically takes a couple of weeks once name approval and documents are in order, depending on government processing times.",
  },
  {
    q: "Do I need GST registration for my business?",
    a: "It depends on your turnover, business type and state. Share a few details with us and we'll tell you whether it's mandatory or optional for your case.",
  },
  {
    q: "Can you help if I've already received a tax or GST notice?",
    a: "Yes — send us the notice and we'll review it, explain what it means, and handle the response or representation.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <Reveal>
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-copper uppercase">
              Get in touch
            </p>
            <h1 className="mt-5 max-w-2xl text-4xl leading-tight font-medium tracking-tight text-balance sm:text-5xl">
              Call, message, or email — whichever is easiest
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Describe what you need in a line or two and we&apos;ll tell you what
              it involves and what it costs before any work begins.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal>
            <a
              href={`tel:${firm.phones[0].tel}`}
              className="group flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-colors hover:border-copper/50"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-ink">
                <Phone className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 font-heading text-base font-medium tracking-tight">
                Call
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {firm.phones[0].display}
              </p>
            </a>
          </Reveal>
          <Reveal delay={0.05}>
            <a
              href={`tel:${firm.phones[1].tel}`}
              className="group flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-colors hover:border-copper/50"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-ink">
                <Phone className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 font-heading text-base font-medium tracking-tight">
                Alternate line
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {firm.phones[1].display}
              </p>
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={`https://wa.me/${firm.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-colors hover:border-copper/50"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-ink">
                <MessageCircle className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 font-heading text-base font-medium tracking-tight">
                WhatsApp
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Chat instantly
              </p>
            </a>
          </Reveal>
          <Reveal delay={0.15}>
            <a
              href={`mailto:${firm.email}`}
              className="group flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-colors hover:border-copper/50"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-ink">
                <Mail className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 font-heading text-base font-medium tracking-tight">
                Email
              </h3>
              <p className="mt-1 text-sm break-all text-muted-foreground">
                {firm.email}
              </p>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-6 flex flex-wrap gap-3">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <a href={`tel:${firm.phones[0].tel}`}>
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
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
      </section>

      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Before you call"
              title="Common questions"
              align="center"
              className="mx-auto"
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq) => (
                <AccordionItem key={faq.q} value={faq.q}>
                  <AccordionTrigger className="text-left font-heading text-base font-medium">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>
    </>
  );
}
