import { ArrowUpRight, DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import {
  hireGuideCopy as copy,
  hireQuestions,
  hireVerdicts,
  scorecard,
  scorecardPdf,
  scorecardScoring,
} from "@/content/products";
import { otherServices } from "@/content/services";
import { bookingLink } from "@/lib/site-config";

const build = otherServices.find((s) => s.id === "freelance");

function DownloadLink({ placement }: { placement: string }) {
  return (
    <a
      href={scorecardPdf}
      download
      data-placement={placement}
      className="inline-flex items-center gap-2 rounded-button bg-accent px-5 py-3 text-sm font-medium text-accent-on transition-colors hover:bg-accent-hover"
    >
      <DownloadSimple size={16} weight="bold" aria-hidden />
      {copy.download}
    </a>
  );
}

export function HireGuide() {
  return (
    <div>
      <div className="-mt-4 mb-14 flex flex-wrap items-center gap-x-5 gap-y-3">
        <DownloadLink placement="scorecard-intro" />
        <p className="text-sm text-ink-secondary">{copy.downloadNote}</p>
      </div>
      <section aria-labelledby="questions">
        <h2 id="questions" className="text-2xl font-medium tracking-tight text-ink md:text-3xl">
          {copy.questionsHeading}
        </h2>
        <ol className="mt-6 border-t border-border">
          {hireQuestions.map((q, i) => (
            <li key={q.id} className="grid grid-cols-[1.5rem_1fr] gap-x-3 border-b border-border py-7">
              <span className="text-lg font-medium tabular-nums text-ink-faint">{i + 1}</span>
              <div>
                <h3 className="text-lg font-medium leading-snug text-ink">{q.question}</h3>
                <p className="mt-2 max-w-[62ch] text-base leading-relaxed text-ink-secondary">{q.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <h3 className="mt-12 text-lg font-medium text-ink">{copy.verdictsHeading}</h3>
        <dl className="mt-4 grid gap-px overflow-hidden rounded-card border border-border bg-border md:grid-cols-3">
          {hireVerdicts.map((v) => (
            <div key={v.id} className="flex flex-col bg-surface p-6">
              <dt className="text-xl font-medium tracking-tight text-ink">{v.verdict}</dt>
              <dd className="mt-1 text-sm font-medium text-ink">{v.when}</dd>
              <dd className="mt-3 text-base leading-relaxed text-ink-secondary">{v.next}</dd>
              {v.id === "build" && build && (
                <dd className="mt-auto pt-5">
                  <a
                    href={bookingLink(build.bookingUrl, "hire-guide-verdict")}
                    className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 hover:decoration-accent"
                  >
                    {build.linkLabel}
                    <ArrowUpRight size={14} weight="bold" aria-hidden />
                  </a>
                </dd>
              )}
              {v.id === "hire" && (
                <dd className="mt-auto pt-5">
                  <a
                    href="#scorecard"
                    className="inline-flex py-2 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 hover:decoration-accent"
                  >
                    {copy.verdictHireLink}
                  </a>
                </dd>
              )}
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="scorecard" className="mt-20 scroll-mt-24 md:mt-24">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <h2 id="scorecard" className="text-2xl font-medium tracking-tight text-ink md:text-3xl">
              {copy.scorecardHeading}
            </h2>
            <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-ink-secondary">
              {copy.scorecardIntro} {scorecardScoring.scale}
            </p>
          </div>
          <DownloadLink placement="scorecard-top" />
        </div>

        <ol className="mt-8 border-t border-border-strong">
          {scorecard.map((row, i) => (
            <li key={row.id} className="border-b border-border py-8">
              <div className="grid grid-cols-[1.5rem_1fr] gap-x-3">
                <span className="text-lg font-medium tabular-nums text-ink-faint">{i + 1}</span>
                <div>
                  <h3 className="max-w-[46ch] text-xl font-medium leading-snug tracking-tight text-ink">
                    {row.ask}
                  </h3>
                  <div className="mt-5 grid gap-x-10 gap-y-4 md:grid-cols-2">
                    <p className="max-w-[60ch] text-base leading-relaxed text-ink">
                      <span className="font-medium text-accent">Strong:</span> {row.strong}
                    </p>
                    <p className="max-w-[60ch] text-base leading-relaxed text-ink-secondary">
                      <span className="font-medium text-ink">Weak:</span> {row.weak}
                    </p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-x-12 gap-y-6 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-medium text-ink">{copy.scoreHeading}</h3>
            <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-ink-secondary">{scorecardScoring.rule}</p>
          </div>
          <div>
            <h3 className="text-lg font-medium text-ink">{copy.toolsHeading}</h3>
            <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-ink-secondary">{scorecardScoring.tools}</p>
          </div>
        </div>
      </section>

      <div className="mt-16 rounded-card bg-ink p-6 text-dark-text md:p-9">
        <p className="text-2xl font-medium tracking-tight">{copy.closeHeading}</p>
        <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-dark-text-secondary">
          {copy.closeBody}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <DownloadLink placement="scorecard-bottom" />
          {build && (
            <a
              href={bookingLink(build.bookingUrl, "hire-guide")}
              className="inline-flex items-center gap-1.5 py-3 text-sm font-medium underline decoration-dark-border underline-offset-4 hover:decoration-dark-text"
            >
              {build.linkLabel}
              <ArrowUpRight size={14} weight="bold" aria-hidden />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
