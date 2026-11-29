import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import PartnerMarquee from "@/components/PartnerMarquee";
import Placements from "@/components/Placements";
import {
  homeContent,
  siteContent,
  applyCta,
  displayText,
} from "@/lib/content";

export const metadata: Metadata = {
  title:
    "Laurier Private Capital | Waterloo's premier destination for private capital",
  description:
    "LPC trains the next generation of venture capital and private equity investors at Wilfrid Laurier University.",
};

export default function HomePage() {
  const { hero, stats, pillars } = homeContent;
  const cta = applyCta();
  const open = siteContent.hiring.analystApplicationsOpen;

  return (
    <>
      {/* Hero */}
      <section className="hero-dark text-white">
        <Container className="py-28 md:py-40">
          <Eyebrow tone="gold">{hero.eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-4xl font-display text-[2.6rem] leading-[1.05] tracking-tight md:text-7xl">
            {hero.headline}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">
            {hero.subline}
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            {open ? (
              <>
                <Button href={cta.href}>{cta.label}</Button>
                <Button href="/join" variant="outline-dark">
                  Become a Member
                </Button>
              </>
            ) : (
              <>
                <Button href={siteContent.forms.generalMember}>Become a Member</Button>
                <Button href={cta.href} variant="outline-dark">
                  {cta.label}
                </Button>
              </>
            )}
          </div>
        </Container>
      </section>

      {/* Partner marquee */}
      <PartnerMarquee />

      {/* Stats bar */}
      <section className="border-t border-white/10 bg-lpc-ink text-white">
        <Container className="py-14">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {stats.items.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 90}>
                <div className="border-l-2 border-lpc-gold pl-5">
                  <p className="font-display text-4xl tracking-tight text-white md:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-[0.82rem] uppercase tracking-[0.14em] text-white/60">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* What we do */}
      <section className="bg-white">
        <Container className="py-24 md:py-32">
          <Reveal>
            <Eyebrow>What we do</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-3xl tracking-tight md:text-5xl">
              Three pillars, one mission.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 100}>
                <Link
                  href={pillar.href}
                  className="card-lift group flex h-full flex-col border border-lpc-ink/10 bg-white p-8"
                >
                  <span className="text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-lpc-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-2xl tracking-tight text-lpc-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-lpc-slate">
                    {pillar.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-lpc-purple">
                    Learn more
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Placements */}
      <Placements />

    </>
  );
}
