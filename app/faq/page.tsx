import type { Metadata } from "next";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import Accordion from "@/components/Accordion";
import { faqContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about Laurier Private Capital's Analyst Program, eligibility, time commitment, and the Venture Trek.",
};

export default function FaqPage() {
  return (
    <section className="bg-white">
      <Container className="max-w-4xl py-12 md:py-16">
        <Eyebrow>FAQ</Eyebrow>
        <h1 className="mt-3 font-display text-3xl tracking-tight md:text-4xl">
          Common questions.
        </h1>
        <div className="mt-10">
          <Accordion items={faqContent.items} />
        </div>
      </Container>
    </section>
  );
}
