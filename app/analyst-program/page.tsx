import type { Metadata } from "next";
import {
  Search,
  FileSearch,
  BarChart3,
  Lightbulb,
  Presentation,
  UserRound,
} from "lucide-react";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import Button from "@/components/Button";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Amp from "@/components/Amp";
import { siteContent, displayText } from "@/lib/content";

export const metadata: Metadata = {
  title: "Analyst Program",
  description:
    "LPC's competitive, term-long Analyst Program: weekly modules and case studies, bi-weekly expert workshops, an industry research project, and a Venture Trek to Toronto.",
};

const timeline = [
  {
    step: "Application",
    body: "A short written application at the start of each term. No finance resume needed.",
  },
  {
    step: "Selection",
    body: "Interviews with the exec team. Cohorts are kept small for real feedback and real reps.",
  },
  {
    step: "Weekly Modules & Case Studies",
    body: "Weekly sessions on the fundamentals of private capital, applied through real case studies.",
  },
  {
    step: "Bi-weekly Expert Workshops",
    body: "Working sessions with practitioners from Canada's leading private capital firms.",
  },
  {
    step: "Industry Research Project",
    body: "Teams map an industry and build a defensible investment perspective on it.",
  },
  {
    step: "Venture Trek in Toronto",
    body: "The capstone. Analysts present their research directly to investment teams at real firms.",
  },
];

const skills = [
  { icon: Search, label: "Sourcing", body: "How investors find companies before everyone else does." },
  { icon: FileSearch, label: "Diligence", body: "Interrogating a business: market, moat, team, and unit economics." },
  { icon: BarChart3, label: "SaaS Metrics & Valuation", body: "ARR, retention, burn, and how to actually value a private company." },
  { icon: Lightbulb, label: "Investment Thesis", body: "Building a defensible point of view on an industry or company." },
  { icon: Presentation, label: "Presenting to an IC", body: "Defending your work in front of an investment committee." },
  { icon: UserRound, label: "Your Investor Brand", body: "Networking, writing, and building a presence in the industry." },
];

export default function AnalystProgramPage() {
  const { analystProgram, forms, hiring } = siteContent;
  return (
    <>
      <PageHero
        eyebrow="Analyst Program"
        title="Four months. Real training. Real investors."
        intro="A competitive, structured, term-long program that takes you from first principles to presenting an investment thesis to professionals at real firms."
      />

      {/* Timeline */}
      <section className="bg-white">
        <Container className="py-24 md:py-32">
          <Reveal>
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-3xl tracking-tight md:text-5xl">
              One term, six stages.
            </h2>
          </Reveal>
          <ol className="mt-14 space-y-0">
            {timeline.map((item, i) => (
              <Reveal key={item.step} delay={i * 60}>
                <li className="relative grid gap-1 border-l-2 border-lpc-purple/20 pb-12 pl-8 last:pb-0 lg:grid-cols-[320px_1fr] lg:items-baseline lg:gap-8">
                  <span
                    className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-lpc-purple bg-white"
                    aria-hidden
                  />
                  <span className="font-display text-xl tracking-tight text-lpc-purple lg:whitespace-nowrap">
                    {String(i + 1).padStart(2, "0")}&ensp;
                    {item.step.split(" & ").map((part, k, arr) => (
                      <span key={k}>
                        {part}
                        {k < arr.length - 1 && (
                          <>
                            {" "}
                            <Amp />{" "}
                          </>
                        )}
                      </span>
                    ))}
                  </span>
                  <p className="leading-relaxed text-lpc-slate xl:whitespace-nowrap">{item.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* What you learn */}
      <section className="bg-lpc-mist">
        <Container className="py-24 md:py-32">
          <Reveal>
            <Eyebrow>What you learn</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-3xl tracking-tight md:text-5xl">
              The working toolkit of a private capital investor.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s, i) => (
              <Reveal key={s.label} delay={i * 70}>
                <div className="card-lift h-full border border-lpc-ink/10 bg-white p-7">
                  <s.icon size={24} className="text-lpc-purple" aria-hidden />
                  <h3 className="mt-4 text-lg font-semibold tracking-tight">
                    {s.label}
                  </h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-lpc-slate">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Venture Trek */}
      <section className="hero-dark text-white">
        <Container className="py-24 md:py-32">
          <Reveal>
            <Eyebrow tone="gold">Venture Trek</Eyebrow>
            <h2 className="mt-4 max-w-3xl font-display text-3xl tracking-tight md:text-5xl">
              Present your research to real investment teams.
            </h2>
            <p className="mt-6 max-w-2xl leading-relaxed text-white/75">
              Every cohort ends with a trip to Toronto. Analysts walk into the
              offices of real firms and present their industry research to the
              investment teams themselves, then take questions. Past Venture
              Trek hosts include Framework Venture Partners and Novacap.
            </p>
            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              {["Framework Venture Partners", "Novacap"].map(
                (firm) => (
                  <span
                    key={firm}
                    className="border-b border-lpc-gold/60 pb-1 font-display text-xl tracking-tight text-white/90"
                  >
                    {firm}
                  </span>
                )
              )}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Eligibility & timeline */}
      <section className="bg-white">
        <Container className="py-24 md:py-32">
          <div className="grid gap-14 md:grid-cols-2">
            <Reveal>
              <Eyebrow>Eligibility</Eyebrow>
              <h2 className="mt-4 font-display text-3xl tracking-tight">
                Who can apply
              </h2>
              <p className="mt-5 leading-relaxed text-lpc-slate">
                Wilfrid Laurier University students in any program and any year,
                including double degree students. No prior finance experience required; we train
                you.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <Eyebrow>
                {hiring.analystApplicationsOpen
                  ? `${analystProgram.currentTerm} intake`
                  : "Intake schedule"}
              </Eyebrow>
              <h2 className="mt-4 font-display text-3xl tracking-tight">
                Key dates
              </h2>
              <dl className="mt-5 space-y-4">
                {hiring.analystApplicationsOpen ? (
                  <>
                    <div className="flex justify-between gap-4 border-b border-lpc-ink/10 pb-3">
                      <dt className="text-lpc-slate">Applications open</dt>
                      <dd className="font-medium">{displayText(analystProgram.applicationsOpenDate)}</dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-lpc-ink/10 pb-3">
                      <dt className="text-lpc-slate">Applications close</dt>
                      <dd className="font-medium">{displayText(analystProgram.applicationsCloseDate)}</dd>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between gap-4 border-b border-lpc-ink/10 pb-3">
                      <dt className="text-lpc-slate">Current cohort</dt>
                      <dd className="font-medium">{analystProgram.currentTerm} (applications closed)</dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-lpc-ink/10 pb-3">
                      <dt className="text-lpc-slate">Next intake</dt>
                      <dd className="font-medium">{analystProgram.nextIntake}</dd>
                    </div>
                  </>
                )}
                <div className="flex justify-between gap-4 border-b border-lpc-ink/10 pb-3">
                  <dt className="text-lpc-slate">Program length</dt>
                  <dd className="font-medium">One term (~4 months)</dd>
                </div>
              </dl>
              {hiring.analystApplicationsOpen ? (
                <Button href={forms.analystApplication} className="mt-8">
                  Apply now
                </Button>
              ) : (
                <p className="mt-8 border border-lpc-ink/10 bg-lpc-mist p-4 text-[0.95rem] text-lpc-charcoal">
                  Applications are currently closed. Follow us on{" "}
                  <a
                    href={siteContent.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-lpc-purple underline"
                  >
                    Instagram
                  </a>{" "}
                  to hear when the next intake opens.
                </p>
              )}
            </Reveal>
          </div>
        </Container>
      </section>

      {/* FAQ link */}
      <section className="border-t border-lpc-ink/10 bg-white">
        <Container className="flex flex-col items-start gap-4 py-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg text-lpc-charcoal">
            Questions about eligibility, time commitment, or the Venture Trek?
          </p>
          <Button href="/faq" variant="outline">
            Read the FAQ
          </Button>
        </Container>
      </section>

    </>
  );
}
