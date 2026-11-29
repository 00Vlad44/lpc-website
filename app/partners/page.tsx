import type { Metadata } from "next";
import { Mic, Building, Users, HandCoins } from "lucide-react";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PartnerWall from "@/components/PartnerWall";
import { partnersContent, siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "The firms that host, speak at, and support Laurier Private Capital, and how your firm can get involved.",
};

const ways = [
  {
    icon: Mic,
    title: "Speak at an event",
    body: "Join a fireside panel, deliver a lecture, or run a workshop for a room of students who take the industry seriously.",
  },
  {
    icon: Building,
    title: "Host a Venture Trek visit",
    body: "Welcome a small cohort of trained analysts to your office and hear their industry research first-hand.",
  },
  {
    icon: Users,
    title: "Recruit from the analyst pool",
    body: "Our analysts finish each term with real reps in sourcing, diligence, and thesis-building. Meet them before anyone else.",
  },
  {
    icon: HandCoins,
    title: "Sponsor",
    body: "Support programming, competitions, and the Venture Trek, and put your firm in front of Laurier's most motivated students.",
  },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title="The firms behind our programming."
        intro={partnersContent.invitation}
      />

      <PartnerWall title="In good company." />

      <section className="bg-lpc-mist">
        <Container className="py-24 md:py-32">
          <Reveal>
            <Eyebrow>Get involved</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-3xl tracking-tight md:text-5xl">
              Four ways to work with LPC.
            </h2>
            <p className="mt-6 max-w-2xl leading-relaxed text-lpc-slate">
              We keep the ask simple and the audience serious. Whether it&apos;s
              an hour on a panel or hosting a full Venture Trek visit, we
              handle the logistics and bring you students worth meeting.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {ways.map((way, i) => (
              <Reveal key={way.title} delay={i * 80}>
                <div className="card-lift h-full border border-lpc-ink/10 bg-white p-8">
                  <way.icon size={26} className="text-lpc-purple" aria-hidden />
                  <h3 className="mt-4 font-display text-2xl tracking-tight">
                    {way.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-lpc-slate">
                    {way.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

    </>
  );
}
