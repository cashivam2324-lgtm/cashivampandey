import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  HandCoins,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/brand-mark";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { TeamCard } from "@/components/team-card";
import { firm, services, team } from "@/lib/site-config";

const trustPoints = [
  "ICAI-qualified chartered accountants",
  "Registered legal advocates on the team",
  `Serving clients since ${firm.founded}`,
];

const whyPoints = [
  {
    icon: ShieldCheck,
    title: "One firm, full compliance",
    body: "Tax, GST, ROC and legal drafting handled under one roof, so nothing falls between two consultants.",
  },
  {
    icon: UserCheck,
    title: "Direct access to your CA",
    body: "You deal with the partner handling your file, not a rotating support queue.",
  },
  {
    icon: CalendarClock,
    title: "Deadlines tracked for you",
    body: "Filing due dates, renewals and notices are tracked proactively, not chased after the fact.",
  },
  {
    icon: HandCoins,
    title: "Transparent, upfront pricing",
    body: "Scope and fees are agreed before work begins — no surprise line items later.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="ledger-rule absolute inset-0 opacity-[0.35]" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <Reveal>
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-copper uppercase">
              Chartered Accountants · Est. {firm.founded}
            </p>
            <h1 className="mt-5 text-4xl leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl lg:text-[3.4rem]">
              Straight forward tax, GST &amp; compliance for growing businesses
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              {firm.fullName} handles the filings, audits and legal paperwork
              so you can run the business instead of chasing deadlines.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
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
            </div>
            <ul className="mt-10 flex flex-col gap-2.5 border-t border-border pt-6 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-2.5">
              {trustPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-sm text-foreground/75"
                >
                  <ShieldCheck className="h-4 w-4 shrink-0 text-teal" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="mx-auto lg:mx-0">
            <div className="relative flex h-64 w-64 items-center justify-center rounded-full bg-linear-to-b from-white to-secondary/60 shadow-[0_24px_48px_rgba(28,29,31,0.12)] ring-1 ring-border sm:h-80 sm:w-80">
              <div className="absolute inset-3 rounded-full ring-1 ring-copper/25" />
              <BrandMark className="h-[46%] w-[46%]" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="What we handle"
            title="Compliance and advisory, end to end"
            description="From your first ITR to a full company incorporation, one team covers the accounting, tax and legal side of running a business."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={Math.min(i, 5) * 0.05}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1} className="mt-10">
          <Button asChild variant="outline" className="group">
            <Link href="/services">
              View all services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </Reveal>
      </section>

      {/* Why choose us */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Why this firm"
              title="Built to be the one call you need to make"
            />
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {whyPoints.map((point, i) => (
              <Reveal key={point.title} delay={i * 0.05} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-background text-ink">
                  <point.icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-heading text-base font-medium tracking-tight">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {point.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team preview */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Leadership"
            title="The people signing off on your filings"
            align="center"
            className="mx-auto"
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.slice(0, 4).map((member, i) => (
            <Reveal key={member.name} delay={i * 0.05}>
              <TeamCard member={member} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1} className="mt-10 text-center">
          <Button asChild variant="outline" className="group">
            <Link href="/team">
              Meet the full team
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </Reveal>
      </section>

      {/* CTA band */}
      <section className="border-t border-border bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-center">
          <Reveal>
            <h2 className="max-w-lg font-heading text-2xl font-medium tracking-tight text-balance sm:text-3xl">
              Have a filing deadline coming up? Let&rsquo;s talk before it&rsquo;s urgent.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-copper text-copper-foreground hover:bg-copper/90">
              <a href={`tel:${firm.phones[0].tel}`}>
                <Phone className="h-4 w-4" />
                {firm.phones[0].display}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/20 bg-transparent text-ink-foreground hover:bg-white/10 hover:text-ink-foreground">
              <Link href="/contact">Get in touch</Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
