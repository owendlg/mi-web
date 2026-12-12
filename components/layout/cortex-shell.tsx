"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  BrainCircuit,
  Clapperboard,
  Database,
  Film,
  LayoutDashboard,
  Menu,
  Settings,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const navigationSections = [
  {
    label: "Workspace",
    items: [
      { href: "/", label: "Inicio", icon: LayoutDashboard },
      { href: "/chat", label: "Cortex AI", icon: Bot },
      {
        href: "/video/create",
        label: "Video Studio",
        icon: Film,
        children: [
          { href: "/video/create", label: "Generación", icon: Video },
          { href: "/video/editor", label: "Editor", icon: Clapperboard },
        ],
      },
      { href: "/estudio", label: "Creative Studio", icon: Sparkles },
    ],
  },
  {
    label: "Intelligence",
    items: [
      {
        href: "/cerebro",
        label: "Knowledge",
        icon: BrainCircuit,
        children: [
          { href: "/cerebro", label: "Cerebro", icon: BrainCircuit },
          { href: "/memoria", label: "Memoria", icon: Database },
        ],
      },
      { href: "/skills", label: "Skills", icon: Sparkles },
    ],
  },
  {
    label: "System",
    items: [{ href: "/configuracion", label: "Configuración", icon: Settings }],
  },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function getCurrentPage(pathname: string) {
  for (const section of navigationSections) {
    for (const item of section.items) {
      const child = "children" in item
        ? item.children.find(({ href }) => isActive(pathname, href))
        : undefined;
      if (child) return { section: section.label, label: child.label };
      if (isActive(pathname, item.href)) return { section: section.label, label: item.label };
    }
  }
  if (pathname === "/modelos") return { section: "System", label: "Modelos" };
  if (pathname === "/automatizaciones") return { section: "System", label: "Automatizaciones" };
  return { section: "Cortex Studio", label: "Módulo" };
}

export function CortexShell({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const currentPage = getCurrentPage(pathname);

  const closeMenu = useCallback((restoreFocus = true) => {
    setMenuOpen(false);
    if (restoreFocus) menuButtonRef.current?.focus();
  }, []);

  const handleNavigation = useCallback(
    (href: string) => {
      if (window.innerWidth >= 1024) return;
      if (href === pathname) {
        closeMenu();
      } else {
        closeMenu(false);
      }
    },
    [closeMenu, pathname],
  );

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable.item(0);
      const last = focusable.item(focusable.length - 1);

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [closeMenu, menuOpen]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setMenuOpen(false);
      if (document.activeElement === menuButtonRef.current) return;
      document.querySelector<HTMLElement>(".main-landmark")?.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  const navigation = (
    <>
      <div className="flex h-16 shrink-0 items-center border-b border-white/8 px-4">
        <Link href="/" className="flex items-center gap-3" aria-label="Cortex Studio, ir al inicio">
          <span className="grid size-8 place-items-center border border-violet-400/40 bg-violet-500/10 text-violet-300">
            <BrainCircuit size={17} strokeWidth={1.8} />
          </span>
          <span>
            <span className="block text-[13px] font-semibold tracking-[0.14em]">CORTEX</span>
            <span className="mono block text-[9px] uppercase tracking-[0.22em] text-zinc-500">
              Studio / core
            </span>
          </span>
        </Link>
      </div>

      <nav
        className="thin-scrollbar min-h-0 flex-1 overflow-y-auto px-3 py-4"
        aria-label="Navegación principal"
      >
        {navigationSections.map((section) => (
          <section key={section.label} className="mb-7 last:mb-0">
            <h2 className="mono mb-2 px-2 text-[9px] uppercase tracking-[0.18em] text-zinc-600">
              {section.label}
            </h2>
            <ul className="space-y-1">
              {section.items.map(({ href, label, icon: Icon, ...item }) => {
                const children = "children" in item ? item.children : [];
                const active = isActive(pathname, href) || children.some((child) => isActive(pathname, child.href));
                return (
                  <li key={label}>
                    <Link
                      href={href}
                      onClick={() => handleNavigation(href)}
                      aria-current={isActive(pathname, href) ? "page" : undefined}
                      className={`press-feedback flex min-h-10 items-center gap-3 border px-3 py-2 text-sm transition-colors ${
                        active
                          ? "border-violet-400/25 bg-violet-500/10 text-violet-200"
                          : "border-transparent text-zinc-400 hover:border-white/8 hover:bg-white/[0.025] hover:text-zinc-100"
                      }`}
                    >
                      <Icon size={16} strokeWidth={1.7} aria-hidden="true" />
                      <span className="min-w-0 flex-1">{label}</span>
                      {active && <span className="h-4 w-px shrink-0 bg-violet-300" aria-hidden="true" />}
                    </Link>
                    {children.length > 0 && (
                      <ul className="ml-5 mt-1 space-y-1 border-l border-white/8 pl-3">
                        {children.map(({ href: childHref, label: childLabel, icon: ChildIcon }) => {
                          const childActive = isActive(pathname, childHref);
                          return (
                            <li key={childHref}>
                              <Link
                                href={childHref}
                                onClick={() => handleNavigation(childHref)}
                                aria-current={childActive ? "page" : undefined}
                                className={`press-feedback flex min-h-9 items-center gap-2 px-2 py-1.5 text-xs transition-colors ${
                                  childActive ? "text-violet-200" : "text-zinc-500 hover:text-zinc-200"
                                }`}
                              >
                                <ChildIcon size={14} aria-hidden="true" />
                                {childLabel}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </nav>

      <div className="shrink-0 border-t border-white/8 p-3">
        <div className="flex min-h-12 items-center gap-3 border border-white/8 bg-[#111113] px-3">
          <span className="cortex-ring text-emerald-400" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-xs text-zinc-200">Core local</p>
            <p className="mono truncate text-[9px] uppercase text-zinc-600">
              Sin proveedor activo
            </p>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-dvh bg-[var(--canvas)] lg:grid lg:grid-cols-[232px_minmax(0,1fr)]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[232px] flex-col border-r border-white/8 bg-[#0d0d0f] lg:flex">
        {navigation}
      </aside>

      <button
        type="button"
        className="mobile-backdrop fixed inset-0 z-40 bg-black/70 lg:hidden"
        data-open={menuOpen}
        aria-label="Cerrar navegación"
        aria-hidden={!menuOpen}
        tabIndex={-1}
        disabled={!menuOpen}
        onClick={() => closeMenu()}
      />

      <aside
        ref={drawerRef}
        className="mobile-drawer fixed inset-y-0 left-0 z-50 flex w-[min(88vw,320px)] flex-col border-r border-white/8 bg-[#0d0d0f] lg:hidden"
        data-open={menuOpen}
        id="mobile-navigation"
        role="dialog"
        aria-modal={menuOpen}
        aria-label="Navegación principal"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="press-feedback absolute right-3 top-3 z-10 grid size-10 place-items-center border border-white/8 bg-[#0d0d0f] text-zinc-400 hover:text-zinc-100"
          aria-label="Cerrar menú"
          onClick={() => closeMenu()}
        >
          <X size={18} />
        </button>
        {navigation}
      </aside>

      <main className="main-landmark min-w-0 lg:col-start-2" tabIndex={-1}>
        <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between gap-4 border-b border-white/8 bg-[#0a0a0b]/95 px-4 backdrop-blur lg:px-6">
          <button
            ref={menuButtonRef}
            type="button"
            className="cortex-icon-button cortex-button--secondary press-feedback mobile-menu-trigger"
            aria-label="Abrir menú"
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={18} />
          </button>

          <div className="flex min-w-0 flex-col leading-tight lg:flex-row lg:items-center lg:gap-2" aria-live="polite">
            <span className="mono hidden text-[9px] uppercase tracking-[0.16em] text-zinc-600 lg:inline">
              {currentPage.section}
            </span>
            <span className="hidden text-zinc-700 lg:inline" aria-hidden="true">/</span>
            <span className="truncate text-xs text-zinc-300">{currentPage.label}</span>
          </div>

          <div className="ml-auto flex min-w-0 items-center gap-3">
            <span className="mono hidden text-[10px] text-zinc-600 sm:inline">
              LOCAL / CORE
            </span>
            <span
              className="grid size-8 shrink-0 place-items-center border border-white/10 bg-zinc-800 text-[10px] font-medium text-zinc-300"
              aria-label="Cuenta propietaria"
              title="Cuenta propietaria"
            >
              CS
            </span>
          </div>
        </header>
        <div key={pathname} className="route-transition">
          {children}
        </div>
      </main>
    </div>
  );
}
