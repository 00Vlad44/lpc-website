"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

// The footer appears on the home page only
export default function FooterGate() {
  const pathname = usePathname() ?? "/";
  if (pathname !== "/" && pathname !== "") return null;
  return <Footer />;
}
