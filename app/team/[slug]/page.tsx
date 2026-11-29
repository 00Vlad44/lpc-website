import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Linkedin } from "lucide-react";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import { allTeamMembers, displayText, siteContent } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return allTeamMembers().map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = allTeamMembers().find((m) => m.slug === slug);
  if (!member) return {};
  const name = displayText(member.name);
  return {
    title: `${name}, ${member.role}`,
    description: `${name}, ${member.role} at Laurier Private Capital. ${member.program}.`,
  };
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export default async function TeamMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = allTeamMembers().find((m) => m.slug === slug);
  if (!member) notFound();
  const name = displayText(member.name);

  return (
    <>
      <section className="bg-white">
        <Container className="py-16 md:py-24">
          <Link
            href="/team"
            className="inline-flex items-center gap-2 text-[0.9rem] font-medium text-lpc-slate transition-colors hover:text-lpc-purple"
          >
            <ArrowLeft size={16} aria-hidden />
            Back to the team
          </Link>

          <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,340px)_1fr] md:gap-16">
            <div className="relative aspect-[4/4.6] w-full max-w-[340px] overflow-hidden bg-lpc-mist">
              {member.photo ? (
                <Image
                  src={`/team/${member.photo}`}
                  alt={`Portrait of ${name}`}
                  fill
                  sizes="(min-width: 768px) 340px, 100vw"
                  priority
                  className="object-cover"
                />
              ) : (
                <div
                  className="flex h-full w-full items-center justify-center bg-gradient-to-br from-lpc-purple-deep to-lpc-purple"
                  aria-hidden
                >
                  <span className="font-display text-7xl tracking-tight text-white/60">
                    {initials(name)}
                  </span>
                </div>
              )}
            </div>

            <div>
              <Eyebrow>{member.group}</Eyebrow>
              <h1 className="mt-4 font-display text-4xl leading-[1.08] tracking-tight md:text-5xl">
                {name}
              </h1>
              <p className="mt-3 text-lg font-medium text-lpc-purple">
                {member.role}
              </p>
              <p className="mt-1 text-lpc-slate">{member.program}</p>

              {member.bio && (
                <div className="mt-8 border-l-2 border-lpc-gold pl-6">
                  <p className="max-w-xl leading-relaxed text-lpc-charcoal">
                    {member.bio}
                  </p>
                </div>
              )}

              {member.linkedin && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 border border-lpc-purple px-5 py-2.5 text-[0.9rem] font-medium text-lpc-purple transition-colors hover:bg-lpc-purple hover:text-white"
                >
                  <Linkedin size={16} aria-hidden />
                  Connect on LinkedIn
                </a>
              )}
            </div>
          </div>
        </Container>
      </section>

    </>
  );
}
