"use client";

import Link from "next/link";
import Particles from "@/components/effects/Particles";
import { useEffect, useRef, useState } from "react";

/*
 * Neural Core — a navigable instrument of the four real Cortex modules.
 * Pure SVG + CSS (no WebGL, no external scripts). The four labelled nodes are
 * real links; every other node, edge and pulse is illustrative and labelled so.
 * Geometry is generated deterministically so server and client markup match.
 */

const C = 400;
type Pt = { x: number; y: number };

const r1 = (n: number) => Math.round(n * 10) / 10;

function polar(deg: number, radius: number): Pt {
  const a = (deg * Math.PI) / 180;
  return { x: r1(C + radius * Math.cos(a)), y: r1(C + radius * Math.sin(a)) };
}

function mulberry32(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function curve(a: Pt, b: Pt, bend: number) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return `M${a.x} ${a.y}Q${r1(mx - dy * bend)} ${r1(my + dx * bend)} ${b.x} ${b.y}`;
}

const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);

const MODULES = [
  { id: "cerebro", label: "Cerebro", href: "/cerebro", index: "SYS / 01", angle: -52, radius: 196, bend: 0.12 },
  { id: "memoria", label: "Memoria", href: "/memoria", index: "SYS / 02", angle: 22, radius: 262, bend: -0.14 },
  { id: "modelos", label: "Modelos", href: "/modelos", index: "SYS / 03", angle: 116, radius: 206, bend: 0.12 },
  { id: "estudio", label: "Estudio", href: "/estudio", index: "SYS / 04", angle: 202, radius: 256, bend: -0.14 },
].map((m) => ({ ...m, pos: polar(m.angle, m.radius) }));

const NUCLEUS: Pt = { x: C, y: C };

// Nucleus → module edges, plus the ring of module-to-module links.
const MODULE_EDGES = MODULES.map((m) => ({ id: m.id, d: curve(NUCLEUS, m.pos, m.bend) }));
const RING_EDGES = MODULES.map((m, i) => {
  const next = MODULES[(i + 1) % MODULES.length];
  return { id: `${m.id}-${next.id}`, d: curve(m.pos, next.pos, 0.16) };
});

// Decorative mid-depth network.
const MID_NODES: Pt[] = (() => {
  const rand = mulberry32(7);
  const out: Pt[] = [];
  let guard = 0;
  while (out.length < 14 && guard++ < 400) {
    const p = polar(rand() * 360, 118 + rand() * 214);
    const clear = out.every((q) => dist(p, q) > 52) && MODULES.every((m) => dist(p, m.pos) > 66) && dist(p, NUCLEUS) > 96;
    if (clear) out.push(p);
  }
  return out;
})();

const MID_EDGES: string[] = (() => {
  const seen = new Set<string>();
  const edges: string[] = [];
  MID_NODES.forEach((a, i) => {
    const near = MID_NODES.map((b, j) => ({ j, d: dist(a, b) }))
      .filter((n) => n.j !== i && n.d < 170)
      .sort((x, y) => x.d - y.d)
      .slice(0, i % 2 === 0 ? 2 : 1);
    near.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (seen.has(key)) return;
      seen.add(key);
      edges.push(curve(a, MID_NODES[j], i % 2 === 0 ? 0.1 : -0.1));
    });
  });
  return edges;
})();

const FAR_STARS = (() => {
  const rand = mulberry32(21);
  return Array.from({ length: 32 }, () => {
    const p = polar(rand() * 360, 44 + rand() * 330);
    return { ...p, r: r1(0.8 + rand() * 0.9), o: r1(0.2 + rand() * 0.35) };
  });
})();

// Instrument scale: a tick every 3°, a long tick every 15°.
const TICKS = (() => {
  let d = "";
  for (let i = 0; i < 120; i++) {
    const outer = polar(i * 3, 352);
    const inner = polar(i * 3, 352 - (i % 5 === 0 ? 13 : 6));
    d += `M${outer.x} ${outer.y}L${inner.x} ${inner.y}`;
  }
  return d;
})();

const DEGREE_MARKS = [0, 90, 180, 270].map((deg) => ({ deg, ...polar(deg, 376) }));

const SCAN_ARC = `M${polar(-104, 300).x} ${polar(-104, 300).y}A300 300 0 0 1 ${polar(-62, 300).x} ${polar(-62, 300).y}`;

// Pulses travel along selected edges. Durations and offsets are deliberately uneven.
const PULSES = [
  { d: MODULE_EDGES[0].d, dur: "6.4s", delay: "-1.2s", small: false },
  { d: MODULE_EDGES[1].d, dur: "8.2s", delay: "-4.6s", small: false },
  { d: MODULE_EDGES[2].d, dur: "7.1s", delay: "-2.9s", small: true },
  { d: MODULE_EDGES[3].d, dur: "9.0s", delay: "-6.3s", small: true },
  { d: RING_EDGES[1].d, dur: "10.4s", delay: "-3.4s", small: true },
];

// Parallax depth per layer (px at full pointer deflection).
const PARALLAX = [6, 14, 24];

export function NeuralCore() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const farRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const nearRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // Pause the loops whenever the instrument is off screen.
    const observer = new IntersectionObserver(([entry]) => {
      root.dataset.active = String(entry.isIntersecting);
    });
    observer.observe(root);

    const layers = [farRef.current, midRef.current, nearRef.current];
    const hero = root.closest<HTMLElement>("section") ?? root;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let detach = () => {};

    const attach = () => {
      detach();
      if (!finePointer.matches || reduceMotion.matches) return;

      const current = { x: 0, y: 0 };
      const target = { x: 0, y: 0 };
      let raf = 0;
      let last = 0;

      const apply = () => {
        layers.forEach((layer, i) => {
          if (layer) {
            layer.style.transform = `translate3d(${(current.x * PARALLAX[i]).toFixed(2)}px, ${(current.y * PARALLAX[i]).toFixed(2)}px, 0)`;
          }
        });
      };

      const tick = (now: number) => {
        const dt = last ? Math.min(now - last, 64) : 16;
        last = now;
        const k = 1 - Math.exp(-dt / 140);
        current.x += (target.x - current.x) * k;
        current.y += (target.y - current.y) * k;
        apply();
        if (Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.002) {
          raf = requestAnimationFrame(tick);
        } else {
          raf = 0;
          last = 0;
        }
      };

      const schedule = () => {
        if (!raf) raf = requestAnimationFrame(tick);
      };

      const onMove = (event: PointerEvent) => {
        const rect = hero.getBoundingClientRect();
        target.x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
        target.y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
        schedule();
      };

      const onLeave = () => {
        target.x = 0;
        target.y = 0;
        schedule();
      };

      hero.addEventListener("pointermove", onMove, { passive: true });
      hero.addEventListener("pointerleave", onLeave);

      detach = () => {
        hero.removeEventListener("pointermove", onMove);
        hero.removeEventListener("pointerleave", onLeave);
        if (raf) cancelAnimationFrame(raf);
        layers.forEach((layer) => {
          if (layer) layer.style.transform = "";
        });
      };
    };

    attach();
    finePointer.addEventListener("change", attach);
    reduceMotion.addEventListener("change", attach);

    return () => {
      observer.disconnect();
      finePointer.removeEventListener("change", attach);
      reduceMotion.removeEventListener("change", attach);
      detach();
    };
  }, []);

  return (
    <div className="nc-wrap">
      <div className="nc-particles" aria-hidden="true">
        <Particles
          particleCount={92}
          particleSpread={7}
          speed={0.035}
          particleColors={["#8b5cf6", "#c4b5fd", "#ffffff"]}
          moveParticlesOnHover={false}
          particleBaseSize={54}
          sizeRandomness={0.75}
          disableRotation={false}
          pixelRatio={1}
          glow={0.45}
          twinkle={0.32}
          connections
          connectionDistance={82}
          clickBurst={false}
          intro={false}
          paused={reducedMotion}
          opacity={0.58}
          className="nc-particles__canvas"
        />
      </div>
      <div ref={rootRef} className="nc" data-active="true">
        {/* Static scale: rings, ticks, degree marks */}
        <div className="nc-layer nc-enter nc-enter--0" aria-hidden="true">
          <svg viewBox="0 0 800 800" focusable="false">
            <g className="nc-ring-line">
              <circle cx={C} cy={C} r={352} />
              <circle cx={C} cy={C} r={300} />
              <circle cx={C} cy={C} r={236} />
              <circle cx={C} cy={C} r={160} />
              <circle cx={C} cy={C} r={84} />
              <path d={`M${C} 28V${C - 96}M${C} ${C + 96}V772M28 ${C}H${C - 96}M${C + 96} ${C}H772`} />
            </g>
            <path className="nc-ticks" d={TICKS} />
            {DEGREE_MARKS.map((m) => (
              <text key={m.deg} className="nc-degree" x={m.x} y={m.y} textAnchor="middle" dominantBaseline="middle">
                {String(m.deg).padStart(3, "0")}
              </text>
            ))}
          </svg>
        </div>

        {/* Slow counter-rotating scan rings */}
        <div className="nc-layer nc-spin nc-spin--a" aria-hidden="true">
          <svg viewBox="0 0 800 800" focusable="false">
            <circle className="nc-dash nc-dash--fine" cx={C} cy={C} r={300} />
            <path className="nc-scan" d={SCAN_ARC} />
          </svg>
        </div>
        <div className="nc-layer nc-spin nc-spin--b" aria-hidden="true">
          <svg viewBox="0 0 800 800" focusable="false">
            <circle className="nc-dash nc-dash--long" cx={C} cy={C} r={236} />
          </svg>
        </div>

        {/* Far depth: sparse stars */}
        <div ref={farRef} className="nc-layer nc-layer--far nc-enter nc-enter--1" aria-hidden="true">
          <svg viewBox="0 0 800 800" focusable="false">
            {FAR_STARS.map((s, i) => (
              <circle key={i} className="nc-star" cx={s.x} cy={s.y} r={s.r} opacity={s.o} />
            ))}
          </svg>
        </div>

        {/* Mid depth: illustrative network */}
        <div ref={midRef} className="nc-layer nc-layer--mid nc-enter nc-enter--2" aria-hidden="true">
          <svg viewBox="0 0 800 800" focusable="false">
            <g className="nc-edge nc-edge--quiet">
              {MID_EDGES.map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
            {MID_NODES.map((p, i) => (
              <circle key={i} className="nc-mid-node" cx={p.x} cy={p.y} r={i % 3 === 0 ? 3.4 : 2.4} />
            ))}
          </svg>
        </div>

        {/* Near depth: the four real modules */}
        <nav ref={nearRef} className="nc-layer nc-layer--near nc-enter nc-enter--3" aria-label="Módulos de Cortex Studio">
          <svg viewBox="0 0 800 800" aria-hidden="true" focusable="false">
            <defs>
              <radialGradient id="nc-halo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.34" />
                <stop offset="55%" stopColor="#8b5cf6" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
              </radialGradient>
            </defs>
            <g className="nc-edge nc-edge--ring">
              {RING_EDGES.map((e) => (
                <path key={e.id} d={e.d} />
              ))}
            </g>
            <g className="nc-edge nc-edge--spoke">
              {MODULE_EDGES.map((e) => (
                <path key={e.id} className={`nc-edge--${e.id}`} d={e.d} />
              ))}
            </g>
            <g className="nc-pulses">
              {PULSES.map((p, i) => (
                <path
                  key={i}
                  className={`nc-pulse${p.small ? " nc-pulse--minor" : ""}`}
                  d={p.d}
                  pathLength={100}
                  style={{ animationDuration: p.dur, animationDelay: p.delay }}
                />
              ))}
            </g>
            <circle className="nc-nucleus-halo" cx={C} cy={C} r={104} fill="url(#nc-halo)" />
            <circle className="nc-nucleus-ring" cx={C} cy={C} r={44} />
            <circle className="nc-nucleus" cx={C} cy={C} r={17} />
            <circle className="nc-nucleus-spark" cx={C} cy={C} r={5.5} />
            {MODULES.map((m) => (
              <g key={m.id} className={`nc-dot nc-dot--${m.id}`}>
                <circle className="nc-dot__ring" cx={m.pos.x} cy={m.pos.y} r={11} />
                <circle className="nc-dot__core" cx={m.pos.x} cy={m.pos.y} r={4.2} />
              </g>
            ))}
          </svg>
          <ul className="nc-nodes">
            {MODULES.map((m) => (
              <li key={m.id} style={{ left: `${(m.pos.x / 8).toFixed(2)}%`, top: `${(m.pos.y / 8).toFixed(2)}%` }}>
                <Link href={m.href} className={`nc-node nc-node--${m.id}`}>
                  <span className="nc-node__label">
                    <strong>{m.label}</strong>
                    <span className="mono" aria-hidden="true">
                      {m.index}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="nc-legend mono">Nodos: módulos reales · Pulsos y red: ilustrativos</p>
    </div>
  );
}
