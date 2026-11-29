import Link from "next/link";

type Variant = "primary" | "outline" | "outline-dark" | "gold-text";

const styles: Record<Variant, string> = {
  primary:
    "bg-lpc-purple text-white hover:bg-lpc-purple-light border border-transparent",
  outline:
    "border border-lpc-purple text-lpc-purple hover:bg-lpc-purple hover:text-white",
  "outline-dark":
    "border border-white/40 text-white hover:border-lpc-gold hover:text-lpc-gold",
  "gold-text": "text-lpc-gold hover:text-white border border-transparent px-0",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const external = href.startsWith("http") || href.startsWith("mailto:");
  const cls = `inline-flex items-center justify-center gap-2 px-6 py-3 text-[0.95rem] font-medium tracking-wide transition-colors duration-300 ${styles[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
