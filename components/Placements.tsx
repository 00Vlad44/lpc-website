import Image from "next/image";
import Container from "./Container";
import Eyebrow from "./Eyebrow";
import { placementsContent, type PlacementGroup } from "@/lib/content";

export default function Placements({ page = false }: { page?: boolean }) {
  const Heading = page ? "h1" : "h2";
  const groups = placementsContent.groups as PlacementGroup[];
  return (
    <section className={`bg-lpc-ink text-white ${page ? "min-h-[calc(100vh-72px)]" : ""}`}>
      <Container className="py-16 md:py-20">
        <Eyebrow tone="gold">Placements</Eyebrow>
        <Heading className="mt-4 max-w-2xl font-display text-3xl tracking-tight md:text-5xl">
          Where our members have gone.
        </Heading>
        <p className="mt-5 max-w-2xl text-white/70">{placementsContent.intro}</p>
        <div className="mt-12 space-y-12">
          {groups.map((group) => (
            <div key={group.title}>
              <div className="flex items-center gap-6">
                <h3 className="font-display text-xl tracking-tight text-white/90">{group.title}</h3>
                <div className="h-px flex-1 bg-white/12" aria-hidden />
              </div>
              <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
                {group.firms.map((firm) => (
                  <div
                    key={firm.name}
                    className="flex h-12 items-center justify-center opacity-70 transition-all duration-300 hover:opacity-100 hover:drop-shadow-[0_0_16px_rgba(255,255,255,0.55)]"
                  >
                    {firm.logo ? (
                      <Image
                        src={`/placements/${firm.logo}`}
                        alt={firm.name}
                        width={190}
                        height={48}
                        sizes="190px"
                        style={{ height: `${2.25 * (firm.scale ?? 1)}rem` }}
                        className={`w-full max-w-[190px] object-contain ${firm.wall ? "" : "[filter:brightness(0)_invert(1)]"}`}
                      />
                    ) : (
                      <span className="text-center font-display text-xl tracking-tight text-white">
                        {firm.name}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
