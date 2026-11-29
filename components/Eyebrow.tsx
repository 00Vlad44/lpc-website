export default function Eyebrow({
  children,
  tone = "purple",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "purple" | "gold";
  className?: string;
}) {
  const color = tone === "gold" ? "text-lpc-gold" : "text-lpc-purple";
  return (
    <p
      className={`text-[0.72rem] font-semibold uppercase tracking-[0.22em] ${color} ${className}`}
    >
      {children}
    </p>
  );
}
