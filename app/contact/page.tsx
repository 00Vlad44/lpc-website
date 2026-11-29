import type { Metadata } from "next";
import { Mail, Instagram, Linkedin } from "lucide-react";
import Container from "@/components/Container";
import Eyebrow from "@/components/Eyebrow";
import ContactForm from "@/components/ContactForm";
import Amp from "@/components/Amp";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Laurier Private Capital. Students, firms, speakers, and sponsors welcome.",
};

export default function ContactPage() {
  const { org, social } = siteContent;
  const links = [
    { href: `mailto:${org.email}`, icon: Mail, label: org.email, external: false },
    { href: social.instagram, icon: Instagram, label: "@laurierprivatecapital", external: true },
    { href: social.linkedin, icon: Linkedin, label: "Laurier Private Capital", external: true },
  ];

  return (
    <section className="bg-white">
      <h1 className="sr-only">Contact Laurier Private Capital</h1>
      <Container className="py-12 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <Eyebrow>Reach us directly</Eyebrow>
            <h2 className="mt-4 font-display text-4xl tracking-tight md:text-5xl">
              Email <Amp /> social
            </h2>
            <ul className="mt-10 space-y-6">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.external ? "_blank" : undefined}
                    rel={l.external ? "noopener noreferrer" : undefined}
                    className="group inline-flex items-center gap-4 text-lg text-lpc-charcoal transition-colors hover:text-lpc-purple"
                  >
                    <span className="flex h-11 w-11 items-center justify-center border border-lpc-ink/15 text-lpc-purple transition-colors group-hover:border-lpc-purple">
                      <l.icon size={20} />
                    </span>
                    <span className="font-medium">{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-12 border-l-2 border-lpc-gold pl-5 text-[1.02rem] leading-relaxed text-lpc-slate">
              Firms and speakers: mention your firm and what you have in mind,
              whether a panel seat, a workshop, or a Venture Trek visit, and
              we&apos;ll come back to you with dates.
            </p>
          </div>

          <div>
            <Eyebrow>Send a message</Eyebrow>
            <h2 className="mt-4 font-display text-4xl tracking-tight md:text-5xl">
              We read everything.
            </h2>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
