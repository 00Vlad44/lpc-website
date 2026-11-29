import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Nav from "@/components/Nav";
import FooterGate from "@/components/FooterGate";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://laurierprivatecapital.ca"),
  title: {
    default: "Laurier Private Capital | Waterloo's premier destination for private capital",
    template: "%s | Laurier Private Capital",
  },
  description:
    "Laurier Private Capital (LPC) is a student organization at Wilfrid Laurier University cultivating the next generation of venture capital and private equity investors.",
  openGraph: {
    siteName: "Laurier Private Capital",
    type: "website",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <Nav />
        <main id="main">{children}</main>
        <FooterGate />
      </body>
    </html>
  );
}
