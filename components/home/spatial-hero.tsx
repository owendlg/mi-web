"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const SCENE = "https://prod.spline.design/PBQQBw8bfXDhBo7w/scene.splinecode";
const VIEWER_SCRIPT = "https://unpkg.com/@splinetool/viewer/build/spline-viewer.js";

export function SpatialHero() {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const container = host.current;
    if (!container) return;
    let cancelled = false;
    let viewer: HTMLElement | null = null;

    const mount = () => {
      if (cancelled || !container || viewer) return;
      viewer = document.createElement("spline-viewer");
      viewer.setAttribute("url", SCENE);
      viewer.setAttribute("background", "transparent");
      viewer.setAttribute("loading", "lazy");
      viewer.setAttribute("events-target", "global");
      viewer.setAttribute("aria-label", "Escena 3D interactiva de Cortex Studio");
      viewer.style.width = "100%";
      viewer.style.height = "100%";
      container.appendChild(viewer);
      setReady(true);
    };

    const loadViewer = () => {
      if (customElements.get("spline-viewer")) {
        mount();
        return;
      }
      customElements.whenDefined("spline-viewer").then(() => {
        if (!cancelled) mount();
      });
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-cortex-spline-viewer="true"]',
    );
    if (customElements.get("spline-viewer")) {
      mount();
    } else if (existing) {
      existing.addEventListener("load", loadViewer, { once: true });
      loadViewer();
    } else {
      const script = document.createElement("script");
      script.type = "module";
      script.src = VIEWER_SCRIPT;
      script.dataset.cortexSplineViewer = "true";
      script.onload = loadViewer;
      document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
      viewer?.remove();
    };
  }, []);

  return (
    <section className="spatial-hero spatial-hero--immersive relative isolate overflow-hidden border-b border-white/8">
      <div className="spatial-hero__ambient" aria-hidden="true" />
      <div className="spatial-hero__grid" aria-hidden="true" />
      <div className="spatial-hero__scene-wrap" aria-label="Visualización 3D">
        <div className="spatial-hero__scene-fallback" aria-hidden="true">
          <div className="spatial-hero__fallback-orb"><span /><span /><span /></div>
        </div>
        <div ref={host} className="spatial-hero__scene" data-ready={ready} />
        <div className="spatial-hero__scene-vignette" aria-hidden="true" />
        <div className="spatial-hero__scene-caption"><span className="spatial-hero__status-dot" /> INTERACTIVE 3D ENVIRONMENT</div>
        <span className="spatial-hero__scene-index mono">01 / 04</span>
      </div>
      <div className="spatial-hero__content relative z-10 mx-auto w-full max-w-[1500px]">
        <div className="spatial-hero__copy">
          <p className="mono mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-violet-300">
            <span className="h-px w-8 bg-violet-300/70" /> AI CREATIVE OPERATING SYSTEM
          </p>
          <h1 className="max-w-[700px] text-balance text-[clamp(3.5rem,8vw,7.8rem)] font-semibold leading-[0.86] tracking-[-0.085em] text-zinc-50">
            CORTEX<span className="mt-2 block text-violet-300">STUDIO<span className="text-zinc-600">.</span></span>
          </h1>
          <p className="mt-8 max-w-[440px] text-pretty text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
            Todas tus herramientas de inteligencia. Un espacio para crear sin límites.
          </p>
          <p className="mt-3 max-w-[420px] text-sm leading-6 text-zinc-500">
            Explora modelos, conversa con IA, produce contenido y conecta tus flujos de trabajo desde un solo entorno.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/cerebro" className="cortex-button cortex-button--primary min-h-12 px-5">Explorar Cortex <span aria-hidden="true">↗</span></Link>
            <Link href="/chat" className="cortex-button cortex-button--secondary min-h-12 px-5">Iniciar conversación</Link>
          </div>
          <div className="spatial-hero__metrics mono">
            <div><strong>01</strong><span>UNIFIED WORKSPACE</span></div>
            <div><strong>AI</strong><span>CREATIVE ENGINE</span></div>
            <div><strong>∞</strong><span>IDEAS TO BUILD</span></div>
          </div>
        </div>
      </div>
      <a className="spatial-hero__spline-credit" href="https://spline.design/" target="_blank" rel="noreferrer">Made with Spline</a>
    </section>
  );
}
