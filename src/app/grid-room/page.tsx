import { HandPalm, Play } from "@phosphor-icons/react/dist/ssr";
import { Hub } from "@lucasmarkes/hairline/react";
import { grids } from "@/content/grids";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Cta } from "@/components/Cta";
import { LazyVideo } from "@/components/LazyVideo";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata({
  title: "The Grid Room",
  description:
    "Six GTM systems designed in Bitscale, from a clean account record to enterprise governance. See the steps, the columns and where a person decides, with two video walkthroughs.",
  path: "/grid-room",
});

// Drawn as a spreadsheet because that is what a grid is: these are its columns.
function ColumnSheet({ name, columns }: { name: string; columns: string[] }) {
  return (
    <div className="overflow-hidden rounded-card border border-border-strong bg-surface">
      <p className="border-b border-border px-4 py-3 text-sm font-medium text-ink">Main columns in {name}</p>
      <ul className="-mb-px grid sm:grid-cols-2">
        {columns.map((c, i) => (
          <li key={c} className="flex items-stretch border-b border-border text-sm sm:odd:border-r">
            <span className="flex w-10 shrink-0 items-center justify-center border-r border-border bg-canvas font-mono text-xs text-ink-faint" aria-hidden>
              {String.fromCharCode(65 + i)}
            </span>
            <span className="px-3 py-2.5 text-ink">{c}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function GridRoomPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-10 md:grid-cols-[1.6fr_1fr] md:py-12">
          <div>
            <h1 className="balance max-w-[26ch] text-3xl font-medium leading-[1.12] tracking-tight text-ink md:text-[2.5rem]">
              The Grid Room: six lead systems, opened up.
            </h1>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed md:text-lg text-ink-secondary">
              I design these in Bitscale, a spreadsheet that can look things up and make decisions. For each one you can see
              what it does, its main columns and where a person has to decide.
            </p>
          </div>
          {/* Wrapped: Hairline's own display rule beats a hidden class on the figure. */}
          <div className="hidden md:block">
            <Hub
              className="mx-auto w-full max-w-[260px] [--hairline-plate:var(--color-canvas)]"
              aria-label="One shared foundation feeding the other grids"
              play
            />
          </div>
        </section>

        <nav aria-label="Grids" className="border-y border-border bg-surface">
          <ul className="mx-auto grid max-w-[1200px] px-6 py-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
            {grids.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="group flex min-h-14 items-center justify-between gap-3 py-2">
                  <span>
                    <span className="block text-sm font-medium text-ink group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4">
                      {g.name}
                    </span>
                    <span className="block text-sm text-ink-secondary">{g.stage}</span>
                  </span>
                  {g.video && (
                    <span className="flex shrink-0 items-center gap-1.5 text-sm tabular-nums text-accent">
                      <Play size={12} weight="fill" aria-hidden />
                      <span className="sr-only">Video,</span>
                      {g.video.length}
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mx-auto max-w-[1200px] px-6">
          {grids.map((g) => (
            <section
              key={g.id}
              id={g.id}
              className="grid scroll-mt-16 gap-8 border-b border-border py-14 last:border-b-0 md:py-20 lg:grid-cols-[1fr_1.15fr] lg:gap-16"
            >
              <div>
                <h2 className="balance text-2xl font-medium leading-tight tracking-tight text-ink md:text-3xl">{g.name}</h2>
                <p className="mt-2 text-sm text-ink-secondary">
                  {g.gridNumber}. {g.stage}.
                </p>
                <p className="mt-4 max-w-[52ch] text-base leading-relaxed md:text-lg text-ink">{g.purpose}</p>
                <ol className="mt-5 max-w-[58ch] list-decimal space-y-2 pl-5 text-base leading-relaxed text-ink-secondary marker:text-ink-faint">
                  {g.steps.map((s) => (
                    <li key={s} className="pl-1">
                      {s}
                    </li>
                  ))}
                </ol>
                <p className="mt-6 flex max-w-[58ch] gap-3 rounded-card bg-accent-soft p-4 text-base leading-relaxed text-ink">
                  <HandPalm size={20} weight="fill" className="mt-0.5 shrink-0 text-accent" aria-hidden />
                  <span>
                    <span className="font-medium">Where it stops:</span>{" "}
                    {g.stops}
                  </span>
                </p>
              </div>
              <div className="space-y-5">
                {g.video && (
                  <LazyVideo
                    className="aspect-video w-full overflow-hidden rounded-card border border-border"
                    src={`/videos/${g.video.slug}.mp4`}
                    poster={`/videos/${g.video.slug}.jpg`}
                    label={`Walkthrough of ${g.name}, ${g.video.length}`}
                    length={g.video.length}
                    playOnHash={g.id}
                  />
                )}
                <ColumnSheet name={g.gridNumber} columns={g.columns} />
              </div>
            </section>
          ))}
        </div>
      </main>
      <Cta />
      <Footer />
    </>
  );
}
