import site from "@/content/site.json";
import home from "@/content/home.json";
import team from "@/content/team.json";
import partners from "@/content/partners.json";
import faq from "@/content/faq.json";
import placements from "@/content/placements.json";

export interface TeamMember {
  name: string;
  slug: string;
  role: string;
  program: string;
  linkedin: string;
  photo: string;
  bio: string;
  portfolio: string;
}

export interface Portfolio {
  name: string;
  description: string;
}

export interface TeamGroup {
  title: string;
  members: TeamMember[];
}

export function allTeamMembers(): (TeamMember & { group: string })[] {
  return (team.groups as TeamGroup[]).flatMap((g) =>
    g.members.map((m) => ({ ...m, group: g.title }))
  );
}

export interface Firm {
  name: string;
  logo: string;
  url: string;
  verified?: string;
  wallLogo?: string;
  scale?: number;
}

export const siteContent = site;

/** The primary call to action across the site, which changes when analyst applications are closed. */
export function applyCta() {
  if (site.hiring.analystApplicationsOpen) {
    return {
      href: site.forms.analystApplication,
      label: "Apply to the Analyst Program",
      short: "Apply",
      external: true,
    };
  }
  return {
    href: "/analyst-program",
    label: "Explore the Analyst Program",
    short: "Join",
    external: false,
  };
}
export const homeContent = home;
export const teamContent = team;
export const partnersContent = partners;
export const faqContent = faq;
export const placementsContent = placements;

export interface PlacementGroup {
  title: string;
  firms: { name: string; logo: string; scale?: number; wall?: boolean }[];
}

/**
 * Content files mark unconfirmed values with a leading "TODO:" so the exec
 * team can find them; the rendered site shows the value without the marker.
 */
export function displayText(value: string): string {
  return value.replace(/^TODO:\s*(e\.g\.\s*)?/i, "").trim();
}
