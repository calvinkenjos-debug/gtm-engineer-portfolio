import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeSections } from "@/components/HomeSections";
import { isPersonaKey, personas } from "@/content/personas";

// Served at "/" when the URL carries ?p=<persona> (see rewrites in next.config.ts),
// so every variant is static and cached. Never indexed: the canonical home is "/".
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(personas).map((persona) => ({ persona }));
}

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default async function PersonaHome({ params }: { params: Promise<{ persona: string }> }) {
  const { persona } = await params;
  if (!isPersonaKey(persona)) notFound();
  return <HomeSections persona={persona} />;
}
