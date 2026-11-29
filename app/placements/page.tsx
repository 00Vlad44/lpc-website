import type { Metadata } from "next";
import Placements from "@/components/Placements";

export const metadata: Metadata = {
  title: "Placements",
  description:
    "Where Laurier Private Capital members and alumni have landed co-ops and full-time roles across venture capital, private equity, and investment banking.",
};

export default function PlacementsPage() {
  return <Placements page />;
}
