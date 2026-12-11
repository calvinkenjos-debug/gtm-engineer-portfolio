import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Problems } from "@/components/Problems";
import { Services } from "@/components/Services";
import { Stages } from "@/components/Stages";
import { Systems } from "@/components/Systems";
import { Process } from "@/components/Process";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problems />
        <Services />
        <Stages />
        <Systems />
        {/* <Proof /> stays off until src/content/proof.ts holds real, approved engagements. */}
        <Process />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}