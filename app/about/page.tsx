import type { Metadata } from "next";
import { Rocket, Building2 } from "lucide-react";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Laurier Private Capital's mission, history, and the two disciplines we focus on: venture capital and private equity.",
};

const verticals = [
  {
    icon: Rocket,
    title: "Venture Capital",
    body: "Backing early-stage companies with the potential to define new markets. High risk, long horizons, and outsized outcomes when it works.",
  },
  {
    icon: Building2,
    title: "Private Equity",
    body: "Acquiring established businesses and improving how they operate. Ownership, operational discipline, and long-term value creation.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About LPC"
        title="A student organization built like a firm."
        intro={siteContent.org.mission}
      />

      <section className="bg-white">
        <Container className="py-24 md:py-32">
          <div className="grid gap-14 md:grid-cols-2">
            <Reveal>
              <Eyebrow>Our mission</Eyebrow>
              <h2 className="mt-4 font-display text-3xl tracking-tight md:text-4xl">
                We empower growth.
              </h2>
              <p className="mt-5 leading-relaxed text-lpc-slate">
                Private capital careers are hard to break into as a student.
                The industry is small, network-driven, and rarely recruits on
                campus. LPC exists to close that gap. We give students real
                training, real reps in front of real investors, and a community
                that takes the craft seriously.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <Eyebrow>Our history</Eyebrow>
              <h2 className="mt-4 font-display text-3xl tracking-tight md:text-4xl">
                From LVC to LPC.
              </h2>
              <p className="mt-5 leading-relaxed text-lpc-slate">
                We were founded in 2020 as Laurier Venture Capital (LVC),
                focused on early-stage investing. In September 2023 we rebranded to
                Laurier Private Capital to reflect what our members were
                actually pursuing: both venture capital and private equity, from
                first cheques into startups to buyouts.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-lpc-mist">
        <Container className="py-24 md:py-32">
          <Reveal>
            <Eyebrow>What we focus on</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-3xl tracking-tight md:text-5xl">
              Venture capital and private equity, in plain language.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {verticals.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <div className="card-lift h-full border border-lpc-ink/10 bg-white p-8">
                  <v.icon size={26} className="text-lpc-purple" aria-hidden />
                  <h3 className="mt-4 font-display text-2xl tracking-tight">
                    {v.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-lpc-slate">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-24 md:py-32">
          <Reveal>
            <Eyebrow>Who it&apos;s for</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-3xl tracking-tight md:text-5xl">
              Built for Laurier students.
            </h2>
            <p className="mt-6 max-w-2xl leading-relaxed text-lpc-slate">
              LPC is for Wilfrid Laurier University students, in any program and
              any year, including double degree students. Business, economics,
              computer science, math: if you&apos;re serious about investing,
              you belong here. No prior finance experience required.
            </p>
          </Reveal>
        </Container>
      </section>

    </>
  );
}
