import type { Metadata } from "next";
import { BookOpenCheck, HandCoins, ShieldCheck, Target } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { BrandMark } from "@/components/brand-mark";
import { CaIndiaBadge } from "@/components/ca-india-badge";
import { firm } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `About | ${firm.fullName}`,
  description: `The story, values and standards behind ${firm.fullName}.`,
};

const values = [
  {
    icon: ShieldCheck,
    title: "Accuracy first",
    body: "Every return and filing is reviewed before it goes out — no shortcuts on numbers that carry your name.",
  },
  {
    icon: HandCoins,
    title: "Transparent fees",
    body: "You know the scope and the cost before we start. No hidden charges added mid-engagement.",
  },
  {
    icon: BookOpenCheck,
    title: "Plain-language advice",
    body: "We explain what a notice or a filing actually means for you, not just what to sign.",
  },
  {
    icon: Target,
    title: "Deadlines owned",
    body: "Compliance dates are tracked on our side, so you're reminded well before anything is due.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <Reveal>
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-copper uppercase">
              About the firm
            </p>
            <h1 className="mt-5 text-4xl leading-tight font-medium tracking-tight text-balance sm:text-5xl">
              A practice built around one thing: your compliance, handled properly
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {firm.fullName} was founded in {firm.founded} to give individuals
              and small businesses a single, accountable point of contact for
              tax, GST, company registration, audit and the legal work that
              goes alongside it. Instead of splitting your accounting and
              legal needs across separate consultants, our chartered
              accountants and associated legal advocates work from the same
              file.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mx-auto lg:mx-0">
            <div className="relative flex h-56 w-56 items-center justify-center rounded-full bg-linear-to-b from-white to-secondary/60 shadow-[0_24px_48px_rgba(28,29,31,0.12)] ring-1 ring-border">
              <div className="absolute inset-3 rounded-full ring-1 ring-copper/25" />
              <BrandMark className="h-[46%] w-[46%]" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="How we work"
            title="What you can expect on every engagement"
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {values.map((value, i) => (
            <Reveal key={value.title} delay={i * 0.05}>
              <div className="flex gap-4 rounded-lg border border-border bg-card p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-secondary text-ink">
                  <value.icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-heading text-base font-medium tracking-tight">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-24">
          <Reveal>
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-copper uppercase">
              Registered practice
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl text-2xl font-medium tracking-tight text-balance sm:text-3xl">
              Chartered accountants and legal advocates, working as one team
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Our CAs handle the accounting, tax and audit side. Our advocates
              cover drafting, notices and litigation support. You get one
              point of contact for both.
            </p>
            <CaIndiaBadge className="mx-auto mt-6" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
