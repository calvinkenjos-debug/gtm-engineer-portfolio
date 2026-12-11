import { renderOgCard } from "@/lib/og-card";

export const alt = "Lead #4,821: a synthetic lead record enriched, qualified, routed and held for human review";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgCard();
}
