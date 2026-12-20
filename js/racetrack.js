// "From insight to impact" racetrack: an F1 car drives the track as you scroll.
document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("track");
  const svg = document.getElementById("track-svg");
  const steps = [...document.querySelectorAll("#track-steps li")];
  if (!track || !svg) return;

  const NS = "http://www.w3.org/2000/svg";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, attrs, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };

  // Track layouts: start point, six corners, finish point
  const LAYOUTS = {
    wide: {
      w: 1200, h: 580,
      pts: [[40, 300], [190, 205], [370, 375], [550, 195], [730, 375], [910, 195], [1060, 365], [1165, 280]],
    },
    tall: {
      w: 360, h: 1250,
      pts: [[80, 30], [42, 190], [112, 360], [42, 530], [112, 700], [42, 870], [112, 1040], [78, 1215]],
    },
  };

  // Smooth curve through the points (Catmull-Rom as cubic Béziers)
  const curve = (p) => {
    let d = `M${p[0][0]},${p[0][1]}`;
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
    }
    return d;
  };

  let mode = null, path, len = 0, stepT = [], car, speed, lights = [];

  const build = () => {
    const next = window.innerWidth <= 760 ? "tall" : "wide";
    if (next === mode) return;
    mode = next;
    const L = LAYOUTS[mode];
    track.classList.toggle("tall", mode === "tall");
    track.style.aspectRatio = `${L.w} / ${L.h}`;
    svg.innerHTML = "";
    svg.setAttribute("viewBox", `0 0 ${L.w} ${L.h}`);

    const defs = el("defs", {}, svg);
    const chk = el("pattern", { id: "chk", width: 8, height: 8, patternUnits: "userSpaceOnUse" }, defs);
    el("rect", { width: 8, height: 8, fill: "#fff" }, chk);
    el("rect", { width: 4, height: 4, fill: "#111" }, chk);
    el("rect", { x: 4, y: 4, width: 4, height: 4, fill: "#111" }, chk);

    const d = curve(L.pts);
    path = el("path", { d, fill: "none" }, svg);
    len = path.getTotalLength();

    // where each corner sits along the track
    const samples = [];
    for (let i = 0; i <= 800; i++) {
      const q = path.getPointAtLength((len * i) / 800);
      samples.push([q.x, q.y, i / 800]);
    }
    const nearest = (pt) => samples.reduce((b, s) => {
      const dd = (s[0] - pt[0]) ** 2 + (s[1] - pt[1]) ** 2;
      return dd < b.d ? { d: dd, t: s[2] } : b;
    }, { d: Infinity, t: 0 }).t;
    stepT = L.pts.slice(1).map(nearest);
    stepT[stepT.length - 1] = 1;

    // red-and-white kerbs on each corner
    const kerbs = el("g", {}, svg);
    stepT.slice(0, 6).forEach((t) => {
      const a = Math.max(0, t * len - 60), b = Math.min(len, t * len + 60);
      let pd = "";
      for (let s = a; s <= b; s += 4) {
        const q = path.getPointAtLength(s);
        pd += (pd ? " L" : "M") + q.x.toFixed(1) + "," + q.y.toFixed(1);
      }
      el("path", { d: pd, class: "kerb-w" }, kerbs);
      el("path", { d: pd, class: "kerb-r" }, kerbs);
    });

    el("path", { d, class: "edge" }, svg);
    el("path", { d, class: "asphalt" }, svg);
    el("path", { d, class: "centre" }, svg);

    // start/finish line and grid
    const p0 = path.getPointAtLength(18), p1 = path.getPointAtLength(20);
    const a0 = (Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180) / Math.PI;
    el("rect", { x: -4, y: -19, width: 8, height: 38, fill: "url(#chk)", transform: `translate(${p0.x},${p0.y}) rotate(${a0})` }, svg);

    // start lights gantry
    const g = el("g", { class: "lights", transform: mode === "wide" ? `translate(${L.pts[0][0] - 14},${L.pts[0][1] + 44})` : `translate(${L.pts[0][0] + 44},${L.pts[0][1] + 4})` }, svg);
    el("rect", { x: -6, y: -6, width: 112, height: 28, rx: 6, class: "gantry" }, g);
    // five lights, evenly spaced: 7px gap on every side and between each light
    lights = [0, 1, 2, 3, 4].map((i) => el("circle", { cx: 8 + i * 21, cy: 8, r: 7, class: "light" }, g));

    // corner markers
    stepT.slice(0, 6).forEach((t) => {
      const q = path.getPointAtLength(t * len);
      el("circle", { cx: q.x, cy: q.y, r: 9, class: "marker" }, svg);
    });

    // chequered flag at the finish
    const fq = path.getPointAtLength(len);
    const fg = el("g", { transform: `translate(${fq.x + (mode === "wide" ? -6 : 22)},${fq.y - (mode === "wide" ? 26 : 40)})` }, svg);
    el("rect", { x: 0, y: 0, width: 3, height: 54, rx: 1.5, fill: "#f4efe6" }, fg);
    el("path", { d: "M3,2 C14,-3 22,7 34,2 L34,24 C22,29 14,19 3,24 Z", fill: "url(#chk)", stroke: "#f4efe6", "stroke-width": 1 }, fg);

    // the F1 car (pointing right, centred on 0,0)
    car = el("g", { class: "car" }, svg);
    speed = el("g", { class: "speed" }, car);
    [-7, 0, 7].forEach((y, i) => el("line", { x1: -42, y1: y, x2: -62 - i * 6, y2: y }, speed));
    const body = el("g", {}, car);
    [[-28, -15], [-28, 8], [14, -14], [14, 8]].forEach(([x, y], i) =>
      el("rect", { x, y, width: i < 2 ? 14 : 11, height: 7, rx: 2, class: "tyre" }, body));
    el("rect", { x: -37, y: -13, width: 7, height: 26, rx: 1.5, class: "wing" }, body);
    el("rect", { x: -16, y: -11, width: 19, height: 22, rx: 6, class: "pod" }, body);
    el("path", { d: "M-31,-5 L-8,-8.5 L10,-6 L29,-2.6 L35,0 L29,2.6 L10,6 L-8,8.5 L-31,5 Z", class: "chassis" }, body);
    el("ellipse", { cx: -2, cy: 0, rx: 6.5, ry: 3.6, class: "cockpit" }, body);
    el("path", { d: "M-7,-4.6 Q2,-6.5 4,0 Q2,6.5 -7,4.6", class: "halo" }, body);
    el("rect", { x: 30, y: -12, width: 5, height: 24, rx: 1.5, class: "wing" }, body);
    const num = el("text", { x: -21, y: 2.6, class: "car-num", transform: "rotate(90 -21 0)" }, body);
    num.textContent = "18";

    // label positions
    steps.forEach((li, i) => {
      const pt = L.pts[i + 1];
      li.classList.remove("above", "below");
      if (mode === "wide") {
        const above = pt[1] < 290;
        li.classList.add(above ? "above" : "below");
        li.style.left = `${(pt[0] / L.w) * 100}%`;
        li.style.top = `${((pt[1] + (above ? -34 : 34)) / L.h) * 100}%`;
      } else {
        li.style.left = `${(160 / L.w) * 100}%`;
        li.style.top = `${(pt[1] / L.h) * 100}%`;
      }
    });
    shown = -1;
    render();
  };

  // Scroll progress -> car position, eased for a smooth drive
  let target = 0, shown = -1, running = false;
  const progress = () => {
    const r = track.getBoundingClientRect(), vh = window.innerHeight;
    return {
      // the car reaches the flag while the whole track is still on screen
      t: mode === "wide"
        ? Math.min(1, Math.max(0, (vh * 0.8 - r.top) / Math.max(200, r.height - vh * 0.12)))
        : Math.min(1, Math.max(0, (vh * 0.6 - r.top) / Math.max(200, r.height - vh * 0.15))),
      pre: Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.45))),
    };
  };
  const render = (pre = 1) => {
    const t = Math.max(0, shown);
    const s = Math.min(len - 0.5, t * len);
    const q = path.getPointAtLength(s), q2 = path.getPointAtLength(Math.min(len, s + 1));
    const ang = (Math.atan2(q2.y - q.y, q2.x - q.x) * 180) / Math.PI;
    car.setAttribute("transform", `translate(${q.x},${q.y}) rotate(${ang}) scale(${mode === "wide" ? 1.45 : 1})`);
    steps.forEach((li, i) => li.classList.toggle("passed", t >= stepT[i] - 0.004));
    const markers = svg.querySelectorAll(".marker");
    markers.forEach((m, i) => m.classList.toggle("passed", t >= stepT[i] - 0.004));
    const on = t > 0.004 ? 0 : Math.min(5, Math.floor(pre * 6));
    lights.forEach((l, i) => l.classList.toggle("on", i < on));
    track.classList.toggle("racing", t > 0.004);
  };
  const tick = () => {
    const { t, pre } = progress();
    target = reduce ? 1 : t;
    const prev = shown < 0 ? target : shown;
    shown = prev + (target - prev) * 0.12;
    if (Math.abs(target - shown) < 0.0005) shown = target;
    speed.style.opacity = Math.min(1, Math.abs(shown - prev) * 160);
    render(pre);
    running = shown !== target;
    if (running) requestAnimationFrame(tick);
  };
  const kick = () => { if (!running) { running = true; requestAnimationFrame(tick); } };

  build();
  window.addEventListener("scroll", kick, { passive: true });
  window.addEventListener("resize", () => { build(); kick(); });
  kick();
});
