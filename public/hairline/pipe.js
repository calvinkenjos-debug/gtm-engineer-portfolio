/**
 * Pipe: a run of seven flanged pipe sections lying on saddles over a base
 * plate, joined at six joints, one for each check in the lead leak check. At
 * rest one joint stands slightly open with a drip under it and a puddle on the
 * plate: the leak. The pointer picks the joint nearest it along the run; the
 * sections part there, staggered outwards from the joint, and the drip and the
 * puddle move under it. The slider is the gap the joint opens to.
 *
 * Hit test: the joint whose rest centre is nearest the pointer's screen x,
 * read from the rest pose, so a section sliding away cannot change the pick.
 */
const {
  Cam, circ, clamp, fit, hull, open, poly, prism, proj, rings, ringAt,
  disposer, flatDot, mk, place, pointer, put, register, solid, tdone, tset, tval, tween,
} = HL;

const N = 7, L = 24, R = 8, RF = 10.5, FL = 2.6, ZC = 23, REST_J = 3, REST_GAP = 3.2, STEP = 45;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let gap = value;

  const C = Cam(45, 0.5, 1.66);
  const XN = N * L;
  fit(C, [[-14, -18, -5], [XN + 14, 18, -5], [-14, 18, -5], [XN + 14, -18, -5], [-8, 0, ZC + RF], [XN + 8, 0, ZC + RF]], 200, 170);
  const P = proj(C);
  // A pipe lies along x: its ring is drawn in the y-z plane, and prism's "height" is x.
  const PH = (u, v, x) => P(x, u, ZC + v);
  const pipeRing = circ(R, 40), pipeIn = circ(R - 1.6, 40);
  const flRing = circ(RF, 40), flIn = circ(RF - 1.4, 40), bore = circ(R - 2.4, 40);
  /** A horizontal solid from x0 to x1: its silhouette, and its near end cap as the one dim crease. */
  const lying = (ring, inner, x0, x1) => ({
    sil: poly(hull(ringAt(PH, ring, x0).concat(ringAt(PH, ring, x1)))),
    crease: poly(ringAt(PH, inner, x1)),
  });

  const g = mk("g", {}, svg);
  const [br, bi] = rings(-14, -18, XN + 14, 18, 8, 2);
  put(solid(g), prism(P, (q) => q.nu + q.nv > 0, br, bi, -5, 0));
  // Guides painted on the plate before anything stands on it: where the pipe's axis runs.
  mk("path", { d: open([P(-6, 0, 0), P(XN + 6, 0, 0)]), class: "nf dash lo" }, g);

  // The puddle sits on the plate in front of the pipe, under the open joint.
  const puddle = mk("g", {}, g);
  const pd = [flatDot(puddle, C, 2.4, "dot"), flatDot(puddle, C, 1.1, "dot m"), flatDot(puddle, C, 0.8, "dot m")];

  // Saddles under the middle of each section; they never move.
  const saddles = [];
  for (let i = 0; i < N; i++) {
    const xm = (i + 0.5) * L;
    const [sr, si] = rings(xm - 4, -6.5, xm + 4, 6.5, 2.2, 1);
    saddles.push(prism(P, (q) => q.nu + q.nv > 0, sr, si, 0, ZC - R * 0.5));
  }

  // Sections far to near, each with its saddle first: append order is paint order.
  const secs = [];
  for (let i = 0; i < N; i++) {
    put(solid(g), saddles[i]);
    const s = { o: tween(0), drawn: NaN, parts: [] };
    if (i > 0) s.parts.push({ el: solid(g), ring: flRing, inner: flIn, a: 0, b: FL, joint: i - 1 });
    s.parts.push({ el: solid(g), ring: pipeRing, inner: i === N - 1 ? pipeIn : pipeIn, a: i > 0 ? FL : 0, b: i < N - 1 ? L - FL : L });
    if (i < N - 1) s.parts.push({ el: solid(g), ring: flRing, inner: flIn, a: L - FL, b: L, joint: i });
    if (i === N - 1) s.bore = mk("path", { class: "nf lo" }, g);
    secs.push(s);
  }
  const drip = mk("circle", { r: 1.5, class: "dot" }, g);

  let act = -1, shown = REST_J;
  const at = tween((REST_J + 1) * L);
  const jx = (j) => (j + 1) * L;
  const offset = (i, j, w) => (i <= j ? -w / 2 : w / 2);

  function draw(now) {
    let moving = false;
    secs.forEach((s, i) => {
      const o = tval(s.o, now);
      if (!tdone(s.o, now)) moving = true;
      if (o === s.drawn) return;
      s.drawn = o;
      const x0 = i * L + o;
      for (const p of s.parts) put(p.el, lying(p.ring, p.inner, x0 + p.a, x0 + p.b));
      if (s.bore) s.bore.setAttribute("d", poly(ringAt(PH, bore, x0 + L)));
    });
    // The drip hangs from the open joint's lower edge, between the two sections.
    const j = shown, mid = tval(at, now) + (tval(secs[j].o, now) + tval(secs[j + 1].o, now)) / 2;
    if (!tdone(at, now)) moving = true;
    place(drip, PH(0, -R - 5, mid));
    place(pd[0], P(mid, 14, 0)); place(pd[1], P(mid + 5, 15.5, 0)); place(pd[2], P(mid - 4, 16.5, 0));
    return moving;
  }

  const B = register(stage, (_dt, now) => draw(now));
  bag.add(B.unregister);

  /** Opens joint j (or the resting leak when j is -1); the stagger spreads out from the joint. */
  function choose(j) {
    if (j === act) return;
    act = j;
    const now = performance.now();
    const k = j < 0 ? REST_J : j, w = j < 0 ? REST_GAP : gap;
    shown = k;
    tset(at, jx(k), now, 0);
    secs.forEach((s, i) => {
      const d = i <= k ? k - i : i - k - 1;
      tset(s.o, offset(i, k, w), now, d * STEP);
      for (const p of s.parts) p.el.sil.classList.toggle("hi", p.joint === k);
    });
    read.textContent = j < 0 ? "rest" : `joint ${j + 1}`;
    B.wake();
  }

  // Hit: the joint whose rest centre is nearest on screen x, within reach of the run.
  const centres = Array.from({ length: N - 1 }, (_, j) => P(jx(j), 0, ZC));
  function hit([x, y]) {
    let best = 0;
    centres.forEach((c, j) => { if (Math.abs(c[0] - x) < Math.abs(centres[best][0] - x)) best = j; });
    const c = centres[best];
    if (Math.abs(c[0] - x) > L * 1.2 || Math.abs(c[1] - y) > 70) return -1;
    return clamp(best, 0, N - 2);
  }

  act = 0;
  choose(-1);
  bag.add(pointer(stage, { move: (p) => choose(hit(p)), leave: () => choose(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { gap = v; if (act >= 0) { const j = act; act = -2; choose(j); } },
    destroy: bag.dispose,
  };
}

hairline({
  name: "pipe",
  means: "A run of pipe with six joints. The joint under the pointer opens and drips, the way a leak in a lead flow would.",
  rules: [1, 2, 5, 10],
  range: [6, 11, 17],
  tour: [[130, 101], [186, 129], [270, 171], null],
  mount,
});
