import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Problems } from "@/components/Problems";
import { SampleAudit } from "@/components/SampleAudit";
import { AuditOffer } from "@/components/AuditOffer";
import { Explore } from "@/components/Explore";
import { OtherWays } from "@/components/OtherWays";
import { Process } from "@/components/Process";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";
import type { PersonaKey } from "@/content/personas";

export function HomeSections({ persona }: { persona: PersonaKey }) {
  return (
    <>
      <Nav />
      <main>
        <Hero persona={persona} />
        <Problems />
        <SampleAudit />
        <AuditOffer />
        {/* <Proof /> stays off until src/content/proof.ts holds real, approved engagements. */}
        <Process />
        <Explore />
        <OtherWays />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
