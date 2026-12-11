import type { Metadata } from "next";
import { HomeSections } from "@/components/HomeSections";
import { defaultPersona } from "@/content/personas";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return <HomeSections persona={defaultPersona} />;
}
