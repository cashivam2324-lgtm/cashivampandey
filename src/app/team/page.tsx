import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { TeamCard } from "@/components/team-card";
import { firm, team } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Team | ${firm.fullName}`,
  description: `Meet the chartered accountants and legal advocates at ${firm.fullName}.`,
};

const leadership = team.filter((member) => member.group === "Leadership");
const legal = team.filter((member) => member.group === "Legal");

export default function TeamPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <Reveal>
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-copper uppercase">
              Our people
            </p>
            <h1 className="mt-5 max-w-2xl text-4xl leading-tight font-medium tracking-tight text-balance sm:text-5xl">
              The team behind every filing and every piece of advice
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Chartered accountants handling your numbers, and legal advocates
              covering the drafting and litigation side — working together on
              the same file.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal>
          <SectionHeading eyebrow="Chartered accountants" title="Leadership" />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {leadership.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.05}>
              <TeamCard member={member} />
            </Reveal>
          ))}
        </div>

        <div className="mt-16">
          <Reveal>
            <SectionHeading eyebrow="Advocates" title="Legal Advisory" />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {legal.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.05}>
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
