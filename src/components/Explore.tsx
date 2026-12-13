import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "@phosphor-icons/react/dist/ssr";
import { grids } from "@/content/grids";
import { leakChecks, products } from "@/content/products";
import { stackLayers } from "@/content/stack";
import { toolCategories } from "@/content/tools";
import { ToolLogo } from "@/components/ToolLogo";

const toolCount = toolCategories.reduce((n, c) => n + c.tools.length, 0);
const shownTools = stackLayers.flatMap((layer) => layer.tools.slice(0, 2));
const featured = grids.find((g) => g.id === "late-stage-icp")!;
const videoCount = grids.filter((g) => g.video).length;

const linkClass =
  "inline-flex items-center gap-2 py-3 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent";

// Previews of the three pages behind the home page. The Grid Room leads
// because it is the only place a visitor can watch a real build.
export function Explore() {
  return (
    <section id="explore" className="scroll-mt-16 border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="balance max-w-[20ch] text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
          Look around before you book.
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <Link
              href={`/grid-room#${featured.id}`}
              className="group block overflow-hidden rounded-card bg-ink"
              aria-label={`Watch the ${featured.name} walkthrough in the Grid Room`}
            >
              <Image
                src={`/videos/${featured.video!.slug}.jpg`}
                alt=""
                width={960}
                height={540}
                sizes="(min-width: 1024px) 640px, 100vw"
                className="aspect-video w-full object-cover"
              />
              <span className="flex items-center gap-2 px-5 py-4 text-sm font-medium text-dark-text underline-offset-4 group-hover:underline">
                <Play size={14} weight="fill" aria-hidden />
                Watch the walkthrough ({featured.video!.length})
              </span>
            </Link>
            <h3 className="mt-6 text-2xl font-medium tracking-tight text-ink">Grid Room</h3>
            <p className="mt-2 max-w-[58ch] text-base leading-relaxed text-ink-secondary">
              Six lead systems I designed in Bitscale, with the steps and main columns of each. I walk through {videoCount === 2 ? "two" : videoCount} of
              them on video.
            </p>
            <Link href="/grid-room" className={linkClass}>
              Open the Grid Room
              <ArrowRight size={14} weight="bold" aria-hidden />
            </Link>
          </div>

          <div className="divide-y divide-border border-y border-border lg:self-start">
            <div className="py-8">
              <h3 className="text-2xl font-medium tracking-tight text-ink">Tools</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-secondary">
                {toolCount} sales and marketing tools, sorted by the job they do. Each has a review that says where it
                doesn&apos;t fit.
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-4">
                {shownTools.map((tool) => (
                  <li key={tool.slug} title={tool.name}>
                    <ToolLogo name={tool.name} slug={tool.slug} size={24} />
                  </li>
                ))}
              </ul>
              <Link href="/tools" className={`mt-2 ${linkClass}`}>
                Find a tool
                <ArrowRight size={14} weight="bold" aria-hidden />
              </Link>
            </div>
            <div className="py-8">
              <h3 className="text-2xl font-medium tracking-tight text-ink">Digital products</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-secondary">
                The first one is free: {leakChecks.length === 6 ? "six" : leakChecks.length} checks to run on your own CRM. It
                starts with this one.
              </p>
              <p className="mt-4 rounded-card bg-accent-soft px-4 py-3 text-base font-medium text-ink">{leakChecks[0].question}</p>
              <Link href={`/digital-products/${products[0].slug}`} className={`mt-2 ${linkClass}`}>
                Run the lead leak check
                <ArrowRight size={14} weight="bold" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
