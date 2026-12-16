"use client";

import { useEffect, useRef } from "react";

// Mounts a custom Hairline figure made with the hairline-create skill. The
// kernel and each figure are served unchanged from /public/hairline: the kernel
// as a classic script (it defines the global HL), each figure as a module, which
// calls hairline({ ... }) with its definition. This component does what the
// skill's bench page does: makes the host and the svg, mounts the figure at its
// default value, and plays its tour until a real pointer arrives.

type Figure = {
  name: string;
  means: string;
  range: [number, number, number];
  tour: ([number, number] | null)[] | null;
  mount: (
    host: { stage: HTMLElement; svg: SVGSVGElement; read: { textContent: string | null } },
    value: number,
  ) => { set: (v: number) => void; destroy: () => void };
};

type HLGlobal = {
  inject: (root: Document) => void;
  mk: (tag: string, attrs: Record<string, string>, parent: Element) => SVGSVGElement;
  tour: (stage: HTMLElement, stops: Figure["tour"], onStop?: (i: number) => void) => { stop: () => void };
  LAP: Figure["tour"];
};

declare global {
  interface Window {
    HL?: HLGlobal;
    hairline?: (figure: Figure) => void;
  }
}

const figures = new Map<string, Promise<Figure>>();
const waiting = new Map<string, (f: Figure) => void>();
let kernel: Promise<void> | null = null;

function script(src: string, module: boolean) {
  return new Promise<void>((resolve, reject) => {
    const el = document.createElement("script");
    el.src = src;
    if (module) el.type = "module";
    el.onload = () => resolve();
    el.onerror = () => reject(new Error(`hairline: could not load ${src}`));
    document.head.appendChild(el);
  });
}

function load(name: string): Promise<Figure> {
  const known = figures.get(name);
  if (known) return known;
  kernel ??= script("/hairline/kernel.js", false).then(() => {
    window.hairline = (figure) => waiting.get(figure.name)?.(figure);
  });
  const p = kernel.then(
    () =>
      new Promise<Figure>((resolve, reject) => {
        waiting.set(name, resolve);
        script(`/hairline/${name}.js`, true).catch(reject);
      }),
  );
  figures.set(name, p);
  return p;
}

export function HairlineFigure({
  name,
  label,
  play = false,
  className,
}: {
  name: string;
  label: string;
  play?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};
    load(name).then((figure) => {
      const stage = ref.current, HL = window.HL;
      if (cancelled || !stage || !HL) return;
      HL.inject(document);
      const svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage);
      const read = { textContent: null as string | null };
      const handle = figure.mount({ stage, svg, read }, figure.range[1]);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lap = play && !reduce ? HL.tour(stage, figure.tour || HL.LAP) : null;
      cleanup = () => {
        lap?.stop();
        handle.destroy();
        svg.remove();
      };
    });
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [name, play]);

  return <div ref={ref} data-hairline={name} role="img" aria-label={label} className={className} />;
}
