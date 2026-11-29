import type { Metadata } from "next";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import PageHero from "@/components/PageHero";
import TeamDirectory from "@/components/TeamDirectory";
import {
  teamContent,
  siteContent,
  type Portfolio,
  type TeamGroup,
  type TeamMember,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Team",
  description:
    "The executive team behind Laurier Private Capital: presidents, vice presidents, and directors.",
};

export default function TeamPage() {
  const groups = teamContent.groups as TeamGroup[];
  const portfolios = teamContent.portfolios as Portfolio[];
  const alumni = teamContent.alumni;

  return (
    <>
      <PageHero
        eyebrow="Our team"
        title="The people who run LPC."
        intro="The Laurier students who plan the programming, build the partnerships, and train each cohort."
      />

      <section className="bg-white">
        <Container className="py-20 md:py-28">
          <TeamDirectory groups={groups} portfolios={portfolios} />

          {alumni.show && alumni.members.length > 0 && (
            <div>
              <div className="mt-24 border-t border-lpc-ink/10 pt-16">
                <Eyebrow>{alumni.title}</Eyebrow>
                <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                  {(alumni.members as TeamMember[]).map((member, i) => (
                    <li key={i} className="text-lpc-charcoal">
                      <span className="font-medium">{member.name}</span>
                      <span className="text-lpc-slate"> · {member.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </Container>
      </section>

    </>
  );
}
