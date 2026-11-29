"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { displayText, type Portfolio, type TeamGroup, type TeamMember } from "@/lib/content";

const seniority = (role: string) => {
  if (/^President/.test(role)) return 0;
  if (/^Executive Vice President/.test(role)) return 1;
  if (/^Vice President/.test(role)) return 2;
  if (/^Principal/.test(role)) return 3;
  if (/^Associate/.test(role)) return 4;
  return 5;
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

function MemberCard({ member, index }: { member: TeamMember; index: number }) {
  const name = displayText(member.name);
  return (
    <Link
      href={`/team/${member.slug}`}
      className="card-lift fade-up group flex h-full flex-col border border-lpc-ink/10 bg-white"
      style={{ animationDelay: `${Math.min(index, 12) * 60}ms` }}
    >
      <div className="relative aspect-[4/4.4] w-full overflow-hidden bg-lpc-mist">
        {member.photo ? (
          <Image
            src={`/team/${member.photo}`}
            alt={`Portrait of ${name}`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center bg-gradient-to-br from-lpc-purple-deep to-lpc-purple"
            aria-hidden
          >
            <span className="font-display text-5xl tracking-tight text-white/60">
              {initials(name)}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-medium leading-snug text-lpc-ink transition-colors group-hover:text-lpc-purple">
          {name}
        </h3>
        <p className="mt-1 text-[0.88rem] font-medium text-lpc-purple">{member.role}</p>
        <p className="mt-1 flex-1 text-[0.85rem] text-lpc-slate">{member.program}</p>
        <span className="mt-3 text-[0.82rem] font-medium text-lpc-purple opacity-0 transition-opacity group-hover:opacity-100">
          View profile
        </span>
      </div>
    </Link>
  );
}

export default function TeamDirectory({
  groups,
  portfolios,
}: {
  groups: TeamGroup[];
  portfolios: Portfolio[];
}) {
  const [active, setActive] = useState<string>("All");

  const all = useMemo(() => groups.flatMap((g) => g.members), [groups]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { All: all.length };
    for (const m of all) c[m.portfolio] = (c[m.portfolio] ?? 0) + 1;
    return c;
  }, [all]);
  const tabs = ["All", ...portfolios.map((p) => p.name).filter((p) => counts[p])];

  // Deep links such as /team/#marketing select a filter on load
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const match = tabs.find((t) => slugify(t) === hash);
    if (match) setActive(match);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const select = (tab: string) => {
    setActive(tab);
    const url = tab === "All" ? window.location.pathname : `#${slugify(tab)}`;
    window.history.replaceState(null, "", url);
  };

  const filtered = all
    .filter((m) => m.portfolio === active)
    .sort((a, b) => seniority(a.role) - seniority(b.role));
  const description = portfolios.find((p) => p.name === active)?.description;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter the team by portfolio"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {tabs.map((tab) => {
          const isActive = tab === active;
          return (
            <button
              key={tab}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => select(tab)}
              className={`inline-flex shrink-0 items-center border px-4 py-1.5 font-display text-[1.05rem] tracking-tight transition-colors ${
                isActive
                  ? "border-lpc-purple bg-lpc-purple text-white"
                  : "border-lpc-ink/15 bg-white text-lpc-charcoal hover:border-lpc-purple hover:text-lpc-purple"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {active === "All" ? (
        <div key="all" className="mt-14 space-y-20">
          {groups.map((group, g) => (
            <div key={group.title}>
              <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-lpc-purple">{group.title}</h2>
              <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                {group.members.map((member, i) => (
                  <MemberCard key={member.slug} member={member} index={g * 4 + i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div key={active} className="mt-14">
          <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-lpc-purple">{active}</h2>
          {description && (
            <p className="mt-3 max-w-xl text-lpc-slate">{description}</p>
          )}
          <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.map((member, i) => (
              <MemberCard key={member.slug} member={member} index={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
