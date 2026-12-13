import { ImageResponse } from "next/og";
import type { Product } from "@/content/products";
import { siteConfig } from "@/lib/site-config";

// Shared share-card renderer for opengraph-image and twitter-image.
// Mirrors the hero's synthetic lead record. Colors match the tokens in globals.css.
const steps = [
  ["Enriched", "Two sources disagreed on headcount, so the record got a flag."],
  ["Qualified", "Great fit, lukewarm intent. Scored separately."],
  ["Routed", "Already a customer, so it goes to the account owner."],
  ["Held for review", "Its owner left in March. A person picks the new one."],
] as const;

export function renderOgCard() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f6f6f4",
          color: "#14151a",
          padding: 64,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 24, color: "#686b73" }}>Lead #4,821 · synthetic record</div>
          <div style={{ display: "flex", fontSize: 64, fontWeight: 600, lineHeight: 1.1, marginTop: 16, maxWidth: 980 }}>
            Caught before it hit your AE.
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {steps.map(([state, detail], i) => (
            <div key={state} style={{ display: "flex", alignItems: "center", fontSize: 28 }}>
              <div
                style={{
                  display: "flex",
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  marginRight: 18,
                  background: i === 3 ? "#f6f6f4" : "#12805c",
                  border: i === 3 ? "3px solid #14151a" : "3px solid #12805c",
                }}
              />
              <div style={{ display: "flex", fontWeight: 600, marginRight: 14 }}>{state}</div>
              <div style={{ display: "flex", color: "#686b73" }}>{detail}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26 }}>
          <div style={{ display: "flex", fontWeight: 600 }}>{siteConfig.name}</div>
          <div style={{ display: "flex", color: "#12805c" }}>{siteConfig.role}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}

/** Share card for one digital product, so a social post shows its name. */
export function renderProductCard({ name, summary, format, cost }: Product) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f6f6f4",
          color: "#14151a",
          padding: 64,
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#12805c", fontWeight: 600 }}>{`${cost} ${format.toLowerCase()}`}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2 }}>{name}</div>
          <div style={{ display: "flex", fontSize: 38, lineHeight: 1.35, marginTop: 28, maxWidth: 960, color: "#4b4e56" }}>
            {summary}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
          <div style={{ display: "flex", fontWeight: 600 }}>{siteConfig.name}</div>
          <div style={{ display: "flex", color: "#686b73" }}>{siteConfig.role}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
