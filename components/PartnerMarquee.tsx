import Image from "next/image";
import Container from "./Container";
import Eyebrow from "./Eyebrow";
import { partnersContent, placementsContent, type Firm, type PlacementGroup } from "@/lib/content";

type Tile = { name: string; src: string; scale?: number; white: boolean };

// Partner firms first, then every placement firm not already listed,
// using the same logo files the Placements section shows.
function tiles(): Tile[] {
  const partners = (partnersContent.firms as Firm[]).map((f) => ({
    name: f.name,
    src: f.wallLogo || f.logo ? `/partners/${f.wallLogo || f.logo}` : "",
    scale: f.scale,
    white: !f.wallLogo,
  }));
  const seen = new Set(partners.map((t) => t.name));
  const extra = (placementsContent.groups as PlacementGroup[])
    .flatMap((g) => g.firms)
    .filter((f) => !seen.has(f.name))
    .map((f) => ({
      name: f.name,
      src: f.logo ? `/placements/${f.logo}` : "",
      scale: f.scale,
      white: !f.wall,
    }));
  return [...partners, ...extra];
}

function FirmTile({ firm }: { firm: Tile }) {
  const src = firm.src;
  return (
    <span className="flex h-16 w-52 shrink-0 items-center justify-center px-4 opacity-75 transition-all duration-300 hover:opacity-100 hover:drop-shadow-[0_0_16px_rgba(255,255,255,0.55)]">
      {src ? (
        <Image
          src={src}
          loading="eager"
          alt={firm.name}
          width={160}
          height={40}
          sizes="150px"
          style={{ height: `${2 * (firm.scale ?? 1)}rem` }}
          className={`w-full max-w-[150px] object-contain ${
            firm.white ? "[filter:brightness(0)_invert(1)]" : ""
          }`}
        />
      ) : (
        <span className="whitespace-nowrap font-display text-xl tracking-tight text-white">
          {firm.name}
        </span>
      )}
    </span>
  );
}

export default function PartnerMarquee() {
  const firms = tiles();
  return (
    <section className="bg-lpc-ink text-white">
      <Container className="pt-12 pb-2">
        <p className="text-center text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-lpc-gold">
          Firms we&apos;ve hosted and visited
        </p>
      </Container>
      <div className="marquee overflow-hidden pb-10 pt-5" aria-label="Partner firms">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex"
              aria-hidden={copy === 1 ? true : undefined}
            >
              {firms.map((firm) => (
                <FirmTile key={`${copy}-${firm.name}`} firm={firm} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
