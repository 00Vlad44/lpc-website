import type { Metadata } from "next";
import { Users, GraduationCap, Briefcase, Instagram } from "lucide-react";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Join",
  description:
    "Three ways into Laurier Private Capital: free general membership, the competitive Analyst Program, and seasonal executive team hiring.",
};

export default function JoinPage() {
  const { forms, hiring, social } = siteContent;

  const paths = [
    {
      icon: Users,
      title: "General Member",
      badge: "Free · Open year-round",
      body: "The easiest way in. Event announcements, job postings, and access to every Speaker Series event. No application, no commitment.",
      cta: { href: forms.generalMember, label: "Sign up as a member" },
      open: true,
    },
    {
      icon: GraduationCap,
      title: "Analyst Program",
      badge: hiring.analystApplicationsOpen
        ? "Competitive · Applications open"
        : "Competitive · Applications closed",
      body: "A term-long training program: weekly modules and case studies, expert workshops, an industry research project, and the Venture Trek to Toronto.",
      cta: hiring.analystApplicationsOpen
        ? { href: forms.analystApplication, label: "Apply now" }
        : null,
      closedMessage:
        "Applications are currently closed. Follow us on Instagram for the next intake.",
      open: hiring.analystApplicationsOpen,
    },
    {
      icon: Briefcase,
      title: "Executive Team",
      badge: hiring.execHiringOpen
        ? "Director & VP hiring open"
        : "Hiring opens seasonally",
      body: "Run the organization. Directors and VPs plan events, build firm relationships, train analysts, and shape where LPC goes next.",
      cta: hiring.execHiringOpen
        ? { href: forms.directorHiring, label: "Apply to the exec team" }
        : null,
      closedMessage:
        "Hiring is currently closed. Follow us on Instagram for the next round.",
      open: hiring.execHiringOpen,
    },
  ];

  return (
    <>
      <section className="bg-white">
        <Container className="py-10 md:py-12">
          <div className="mb-8">
            <Eyebrow>Join LPC</Eyebrow>
            <h1 className="mt-3 font-display text-3xl tracking-tight md:text-4xl">
              Three ways in. Pick your pace.
            </h1>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {paths.map((path, i) => (
              <Reveal key={path.title} delay={i * 90} className="h-full">
                <div className="card-lift flex h-full flex-col border border-lpc-ink/10 p-7">
                  <path.icon size={28} className="text-lpc-purple" aria-hidden />
                  <span className="mt-5 w-fit bg-lpc-mist px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-lpc-purple">
                    {path.badge}
                  </span>
                  <h2 className="mt-4 font-display text-2xl tracking-tight">
                    {path.title}
                  </h2>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-lpc-slate">
                    {path.body}
                  </p>
                  {path.cta ? (
                    <Button href={path.cta.href} className="mt-7 w-full">
                      {path.cta.label}
                    </Button>
                  ) : (
                    <div className="mt-7 border border-lpc-ink/10 bg-lpc-mist p-4 text-[0.88rem] leading-relaxed text-lpc-charcoal">
                      {path.closedMessage}{" "}
                      <a
                        href={social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-lpc-purple underline"
                      >
                        <Instagram size={14} aria-hidden />
                        @laurierprivatecapital
                      </a>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

    </>
  );
}
