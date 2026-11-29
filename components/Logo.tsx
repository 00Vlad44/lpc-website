import Image from "next/image";
import Link from "next/link";

export default function Logo({
  dark = false,
  linked = true,
}: {
  dark?: boolean;
  linked?: boolean;
}) {
  const mark = (
    <span className="flex items-center gap-3">
      <Image
        src={dark ? "/brand/lpc-mark-white.png" : "/brand/lpc-mark-purple.png"}
        alt="Laurier Private Capital"
        width={933}
        height={838}
        priority
        className="h-11 w-auto"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[0.6rem] font-semibold uppercase tracking-[0.3em] ${
            dark ? "text-white/80" : "text-lpc-ink/80"
          }`}
        >
          Laurier
        </span>
        <span
          className={`font-display text-[1.25rem] tracking-tight ${
            dark ? "text-white" : "text-lpc-purple"
          }`}
        >
          Private Capital
        </span>
      </span>
    </span>
  );
  if (!linked) return mark;
  return (
    <Link href="/" className="shrink-0">
      {mark}
    </Link>
  );
}
