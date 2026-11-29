import Image from "next/image";
import Container from "./Container";
import Eyebrow from "./Eyebrow";
import { partnersContent, type Firm } from "@/lib/content";

export default function PartnerWall({
  eyebrow = "Firms we've hosted and visited",
  title,
  className = "",
}: {
  eyebrow?: string;
  title?: string;
  className?: string;
}) {
  const firms = partnersContent.firms as Firm[];
  return (
    <section className={`bg-lpc-ink text-white ${className}`}>
      <Container className="py-16 md:py-20">
        <div className="flex items-center gap-6">
          <Eyebrow tone="gold">{eyebrow}</Eyebrow>
          <div className="h-px flex-1 bg-white/12" aria-hidden />
        </div>
        {title && (
          <h2 className="mt-4 font-display text-3xl tracking-tight md:text-4xl">
            {title}
          </h2>
        )}
        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
          {firms.map((firm) => (
            <a
              key={firm.name}
              href={firm.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 items-center justify-center opacity-70 transition-all duration-300 hover:opacity-100 hover:drop-shadow-[0_0_16px_rgba(255,255,255,0.55)]"
            >
              {firm.wallLogo || firm.logo ? (
                <Image
                  src={`/partners/${firm.wallLogo || firm.logo}`}
                  alt={firm.name}
                  width={190}
                  height={48}
                  sizes="190px"
                  style={{ height: `${2.25 * (firm.scale ?? 1)}rem` }}
                  className={`w-full max-w-[190px] object-contain ${
                    firm.wallLogo ? "" : "[filter:brightness(0)_invert(1)]"
                  }`}
                />
              ) : (
                <span className="text-center font-display text-xl tracking-tight text-white">
                  {firm.name}
                </span>
              )}
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
