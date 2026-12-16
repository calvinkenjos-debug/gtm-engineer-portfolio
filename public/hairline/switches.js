/**
 * Switches: a desk control box with three toggle switches, one for each of
 * the three questions in "Before you hire a GTM engineer". Each switch is
 * numbered by the dots behind it and has a lamp in front that is lit when its
 * lever leans back (yes). At rest the answers are yes, no, yes. The pointer
 * flips the switch nearest it along the box; its neighbours lean towards it,
 * a beat later. The slider is how far a lever throws, in degrees.
 *
 * Hit test: the switch whose rest centre is nearest the pointer's screen x,
 * so a lever swinging under the pointer cannot change the pick.
 */
const {
  Cam, circ, fit, hull, poly, prism, proj, rad, rings, ringAt,
  disposer, flatDot, mk, place, pointer, put, register, solid, tdone, tset, tval, tween,
} = HL;

const XS = [24, 62, 100], Y = 24, W = 124, D = 48, ZT = 14, LV = 20, STEP = 60, LEAN = 10;
const REST = [true, false, true];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let throwDeg = value;

  const C = Cam(45, 0.5, 2.2);
  fit(C, [[0, 0, 0], [W, D, 0], [W, 0, 0], [0, D, 0], [0, 0, ZT + LV + 4], [W, 0, ZT + LV + 4], [W, D, ZT + 14]], 200, 172);
  const P = proj(C);
  const front = (q) => q.nu + q.nv > 0;
  const at = (cx, cy) => (u, v, z) => P(cx + u, cy + v, z);

  const g = mk("g", {}, svg);
  const [br, bi] = rings(0, 0, W, D, 10, 2);
  put(solid(g), prism(P, front, br, bi, 0, ZT));

  // On the lid, before the switches stand on it: each switch's number in dots behind it, and its lamp in front.
  const lamps = XS.map((x, i) => {
    for (let k = 0; k <= i; k++) place(flatDot(g, C, 0.9, "dot off"), P(x + (k - i / 2) * 4, 8, ZT));
    return flatDot(g, C, 1.7, "dot off");
  });
  XS.forEach((x, i) => place(lamps[i], P(x, D - 9, ZT)));

  const bez = circ(8.5, 40), bezIn = circ(7.2, 40), boot = circ(3.8, 28), bootIn = circ(3, 28);
  const shaft = circ(1.7, 20), knob = circ(3, 28), knobIn = circ(2.2, 28);
  const sw = XS.map((x) => {
    put(solid(g), prism(at(x, Y), front, bez, bezIn, ZT, ZT + 2.2));
    put(solid(g), prism(at(x, Y), front, boot, bootIn, ZT + 2.2, ZT + 4));
    const lever = mk("g", {}, g);
    return { x, sh: solid(lever), kn: solid(lever), ay: tween(0), ax: tween(0), drawn: "" };
  });

  /** Lever i at back/forward angle ay and sideways lean ax, both in degrees: a shaft from the boot to a knob. */
  function drawLever(s, ay, ax) {
    const key = ay.toFixed(2) + "," + ax.toFixed(2);
    if (key === s.drawn) return;
    s.drawn = key;
    const z0 = ZT + 4, sy = Math.sin(rad(ay)), sx = Math.sin(rad(ax));
    const tx = s.x + LV * sx, ty = Y + LV * sy, tz = z0 + LV * Math.cos(rad(ay)) * Math.cos(rad(ax));
    put(s.sh, { sil: poly(hull(ringAt(at(s.x, Y), shaft, z0).concat(ringAt(at(tx, ty), shaft, tz)))), crease: "" });
    put(s.kn, prism(at(tx, ty), front, knob, knobIn, tz - 1.6, tz + 1.8));
    // Leaning away, the knob is behind the shaft's top: paint it first.
    if (ay < 0) s.sh.g.before(s.kn.g); else s.kn.g.before(s.sh.g);
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    sw.forEach((s) => {
      drawLever(s, tval(s.ay, now), tval(s.ax, now));
      if (!tdone(s.ay, now) || !tdone(s.ax, now)) moving = true;
    });
    return moving;
  });
  bag.add(B.unregister);

  let act = -2;
  /** Flips switch a (-1 for none); the others lean towards it, later the further they are. */
  function choose(a) {
    if (a === act) return;
    act = a;
    const now = performance.now();
    sw.forEach((s, i) => {
      const yes = i === a ? !REST[i] : REST[i];
      const d = a < 0 ? 0 : Math.abs(i - a);
      tset(s.ay, yes ? -throwDeg : throwDeg, now, d * STEP);
      tset(s.ax, a < 0 || i === a ? 0 : Math.sign(a - i) * LEAN, now, d * STEP);
      // One bright place: the flipped switch, or question 1's lamp at rest.
      s.kn.sil.classList.toggle("hi", i === a);
      s.sh.sil.classList.toggle("hi", i === a);
      lamps[i].setAttribute("class", "dot " + (i === a ? (yes ? "" : "off") : a < 0 && i === 0 ? "" : yes ? "m" : "off"));
    });
    read.textContent = a < 0 ? "rest" : `q${a + 1} ${!REST[a] ? "yes" : "no"}`;
    B.wake();
  }

  const centres = XS.map((x) => P(x, Y, ZT));
  function hit([x, y]) {
    let best = 0;
    centres.forEach((c, i) => { if (Math.abs(c[0] - x) < Math.abs(centres[best][0] - x)) best = i; });
    const c = centres[best];
    return Math.abs(c[0] - x) > 40 || Math.abs(c[1] - y) > 80 ? -1 : best;
  }

  choose(-1);
  bag.add(pointer(stage, { move: (p) => choose(hit(p)), leave: () => choose(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { throwDeg = v; const a = act; act = -2; choose(a); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "switches",
  means: "Three switches, one for each question. The one under the pointer flips its answer, and its lamp follows.",
  rules: [1, 2, 4, 10],
  range: [16, 26, 36],
  tour: [[141, 152], [259, 211], [200, 182], null],
  mount,
});
