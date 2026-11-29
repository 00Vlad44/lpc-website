import Container from "./Container";
import Eyebrow from "./Eyebrow";

export default function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="hero-dark text-white">
      <Container className="py-12 md:py-16">
        <Eyebrow tone="gold">{eyebrow}</Eyebrow>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.08] tracking-tight md:text-5xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-white/75">
            {intro}
          </p>
        )}
      </Container>
    </section>
  );
}
