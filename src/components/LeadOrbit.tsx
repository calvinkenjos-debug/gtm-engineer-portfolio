"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { HandPalm, Pause, Play } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/site-config";
import { ToolLogo } from "@/components/ToolLogo";
import type { OrbitOutcome, OrbitStep, PersonaOrbit } from "@/content/personas";

// One synthetic lead travels around the person who builds the system. Desktop
// gets the curved 3D ring; smaller screens get one flat panel that swaps in
// place, so phones never build the ring. Motion stops off-screen, on pause and
// under prefers-reduced-motion (which shows the step where a person decides).

const RADIUS = 335;
const ARC = 50;
const STRIPS = 10;
const PANEL_W = (RADIUS * ARC * Math.PI) / 180;
const PANEL_H = 96;
const STEP_MS = 2800;
const PERSON_MS = 4200;

function useMedia(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", notify);
      return () => list.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Where a panel sits: at the front, just gone by on the left, or anywhere else. */
type Place = "front" | "passed" | "away";

// Only the front panel shows its line. A panel that has gone by shows its name at
// the right-hand end, the part still facing the visitor.
function PanelFace({ step, place = "front" }: { step: OrbitStep; place?: Place }) {
  const person = !step.slug;
  const fade = "transition-opacity duration-500 motion-reduce:transition-none";
  const icon = step.slug ? (
    <ToolLogo name={step.name} slug={step.slug} size={30} className="shrink-0" />
  ) : (
    <HandPalm size={30} weight="fill" className="shrink-0" aria-hidden />
  );
  return (
    <div
      className={`relative h-full w-full rounded-card border ${
        person ? "border-accent bg-accent text-accent-on" : "border-border-strong bg-surface text-ink"
      }`}
    >
      <div className={`flex h-full items-center gap-3.5 px-4 ${fade} ${place === "passed" ? "opacity-0" : ""}`}>
        {icon}
        <span className="min-w-0 text-left">
          <span className="block text-base font-medium leading-tight">{step.name}</span>
          <span
            className={`mt-1 block text-[13px] leading-snug ${fade} ${person ? "" : "text-ink-secondary"} ${
              place === "front" ? "" : "opacity-0"
            }`}
          >
            {step.line}
          </span>
        </span>
      </div>
      {place !== "front" && (
        <div
          className={`absolute inset-0 flex items-center justify-end gap-3 px-4 ${fade} ${
            place === "passed" ? "starting:opacity-0" : "opacity-0"
          }`}
        >
          <span className="text-base font-medium leading-tight">{step.name}</span>
          {icon}
        </div>
      )}
    </div>
  );
}

function CurvedPanel({ step, angle, place }: { step: OrbitStep; angle: number; place: Place }) {
  const slice = ARC / STRIPS;
  const sliceW = PANEL_W / STRIPS;
  const chord = 2 * RADIUS * Math.sin((slice * Math.PI) / 360) + 1.8;
  return Array.from({ length: STRIPS }, (_, i) => {
    const a = angle - ARC / 2 + slice * (i + 0.5);
    // Seen from behind, the first strip is the right-hand end.
    const backRadius = i === 0 ? "0 12px 12px 0" : i === STRIPS - 1 ? "12px 0 0 12px" : undefined;
    return (
      <div
        key={i}
        className="orbit-3d absolute"
        style={{
          width: chord,
          height: PANEL_H,
          left: -chord / 2,
          top: -PANEL_H / 2,
          transform: `rotateY(${a}deg) translateZ(${RADIUS}px)`,
        }}
      >
        <div className="orbit-face">
          <div className="absolute top-0 h-full" style={{ width: PANEL_W, left: -i * sliceW }}>
            <PanelFace step={step} place={place} />
          </div>
        </div>
        <div className="orbit-face orbit-back" style={{ borderRadius: backRadius }} />
      </div>
    );
  });
}

function Outcome({ data, pending, className }: { data: OrbitOutcome; pending?: string; className?: string }) {
  return (
    <div className={`rounded-card border border-border bg-surface p-4 text-left lg:p-5 ${className ?? ""}`}>
      <p className="text-sm font-medium text-ink">{data.heading}</p>
      <p className="mt-3 text-xs text-ink-secondary">{data.label}</p>
      <div className="min-h-[3.25rem]">
        {pending ? (
          <p className="mt-1 text-sm text-ink-secondary">{pending}</p>
        ) : (
          <>
            <p className="mt-0.5 text-xl font-medium tracking-tight text-ink">{data.value}</p>
            <p className="text-sm text-ink-secondary">{data.detail}</p>
          </>
        )}
      </div>
    </div>
  );
}

export function LeadOrbit({ orbit }: { orbit: PersonaOrbit }) {
  const { steps } = orbit;
  const personIndex = steps.findIndex((s) => !s.slug);
  const root = useRef<HTMLDivElement>(null);
  const [turn, setTurn] = useState(Math.max(personIndex - 1, 0)); // opens on the problem, so the fix lands within seconds
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const desktop = useMedia("(min-width: 1024px)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");

  const shown = reduced ? personIndex : turn;
  const active = shown % steps.length;
  const running = !paused && !reduced && onScreen;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.2 });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setTurn((t) => t + 1), active === personIndex ? PERSON_MS : STEP_MS);
    return () => clearTimeout(timer);
  }, [running, turn, active, personIndex]);

  const placeOf = (i: number): Place =>
    i === active ? "front" : (i + 1) % steps.length === active ? "passed" : "away";
  const pending = active < personIndex ? orbit.pending : undefined;

  return (
    <div ref={root} className="relative mt-8 lg:mt-4 lg:h-[500px]">
      <ol className="sr-only">
        {steps.map((s) => (
          <li key={s.name}>{`${s.name}: ${s.line}`}</li>
        ))}
      </ol>

      <svg
        viewBox="0 0 1152 500"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        fill="none"
        stroke="var(--color-border-strong)"
        aria-hidden
      >
        <path d="M100 186C100 270 150 318 246 330" vectorEffect="non-scaling-stroke" />
        <path d="M1052 220C1052 284 1000 314 906 306" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="orbit-scene relative h-[330px] w-full overflow-hidden border-b border-border-strong lg:overflow-visible lg:border-b-0 lg:absolute lg:inset-0 lg:h-full lg:origin-bottom lg:max-xl:scale-[0.8]">
        <div className="orbit-3d absolute inset-0">
          <Image
            src="/portrait-cutout.webp"
            alt={siteConfig.name}
            width={1100}
            height={1135}
            sizes="(min-width: 1024px) 500px, 340px"
            preload
            className="absolute left-1/2 top-0 h-auto w-[340px] max-w-none -translate-x-1/2 lg:w-[500px]"
            style={{ transform: "translateZ(0)" }}
          />
          {desktop && (
            <div className="orbit-3d absolute left-1/2 top-[310px]" aria-hidden>
              <div className="orbit-3d orbit-tilt">
                <div className="orbit-3d orbit-spin" style={{ transform: `rotateY(${(-360 / steps.length) * shown}deg)` }}>
                  {steps.map((s, i) => (
                    <CurvedPanel key={s.name} step={s} angle={(360 / steps.length) * i} place={placeOf(i)} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="absolute inset-x-0 bottom-5 mx-auto h-[84px] max-w-[300px] lg:hidden" aria-hidden>
          <div key={shown} className="orbit-swap h-full">
            <PanelFace step={steps[active]} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 py-5 lg:contents">
        <Outcome data={orbit.before} className="lg:absolute lg:left-0 lg:top-[40px] lg:w-[204px] lg:-rotate-3" />
        <Outcome
          data={orbit.after}
          pending={pending}
          className="lg:absolute lg:right-0 lg:top-[76px] lg:w-[204px] lg:rotate-3"
        />
      </div>

      <div className="flex items-end justify-between gap-4 pb-6 lg:contents">
        <p className="text-left text-sm leading-snug text-ink lg:absolute lg:bottom-7 lg:left-0 lg:w-[210px]">
          {orbit.title}
          <span className="mt-1 block text-ink-secondary">{orbit.tag}</span>
        </p>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play the lead's route" : "Pause the lead's route"}
            className="flex size-11 shrink-0 items-center justify-center rounded-button border border-border bg-surface text-ink transition-colors hover:border-border-strong lg:absolute lg:bottom-7 lg:right-0"
          >
            {paused ? <Play size={16} weight="fill" aria-hidden /> : <Pause size={16} weight="fill" aria-hidden />}
          </button>
        )}
      </div>
    </div>
  );
}
