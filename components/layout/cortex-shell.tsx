"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Bot,
  Boxes,
  BrainCircuit,
  Clapperboard,
  Database,
  LayoutDashboard,
  Menu,
  Settings,
  Sparkles,
  Workflow,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const primaryNavigation = [
  { href: "/", label: "Inicio", icon: LayoutDashboard },
  { href: "/chat", label: "Cortex AI", icon: Bot },
  { href: "/estudio", label: "Estudio", icon: Clapperboard },
  { href: "/cerebro", label: "Cerebro", icon: BrainCircuit },
  { href: "/memoria", label: "Memoria", icon: Database },
];

const secondaryNavigation = [
  { href: "/modelos", label: "Modelos", icon: Boxes },
  { href: "/skills", label: "Skills", icon: Sparkles },
  { href: "/automatizaciones", label: "Automatizaciones", icon: Workflow },
  { href: "/configuracion", label: "Configuración", icon: Settings },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function CortexShell({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  const closeMenu = useCallback((restoreFocus = true) => {
    setMenuOpen(false);
    if (restoreFocus) menuButtonRef.current?.focus();
  }, []);

  const closeMenuForNavigation = useCallback(
    (href: string) => {
      closeMenu(false);
      window.setTimeout(() => {
        if (window.location.pathname === href) {
          document.querySelector<HTMLElement>(".main-landmark")?.focus({ preventScroll: true });
        }
      }, 100);
    },
    [closeMenu],
  );

  const handleMobileNavigation = useCallback(
    (href: string) => {
      if (href === pathname) {
        closeMenu();
        return;
      }
      closeMenuForNavigation(href);
    },
    [closeMenu, closeMenuForNavigation, pathname],
  );

  const handleDrawerClick = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (link) handleMobileNavigation(link.getAttribute("href") ?? "");
    },
    [handleMobileNavigation],
  );

  useEffect(() => {
    if (!menuOpen) return;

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
    };
  }, [closeMenu, menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navigation = (
    <>
      <div className="flex h-16 items-center border-b border-white/8 px-4">
        <Link href="/" className="flex items-center gap-3" aria-label="Cortex Studio">
          <span className="grid size-8 place-items-center border border-amber-500/40 bg-amber-500/10 text-amber-400">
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

      <nav className="thin-scrollbar flex-1 overflow-y-auto px-3 py-4" aria-label="Navegación principal">
        <p className="mono mb-2 px-2 text-[9px] uppercase tracking-[0.18em] text-zinc-600">Operación</p>
        <div className="space-y-1">
          {primaryNavigation.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`press-feedback flex h-10 items-center gap-3 border px-3 text-sm transition-colors ${
                isActive(pathname, href)
                  ? "border-amber-500/25 bg-amber-500/8 text-amber-300"
                  : "border-transparent text-zinc-400 hover:border-white/8 hover:bg-white/[0.025] hover:text-zinc-100"
              }`}
            >
              <Icon size={16} strokeWidth={1.7} />
              <span>{label}</span>
            </Link>
          ))}
        </div>

        <p className="mono mb-2 mt-7 px-2 text-[9px] uppercase tracking-[0.18em] text-zinc-600">Sistema</p>
        <div className="space-y-1">
          {secondaryNavigation.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`press-feedback flex h-10 items-center gap-3 border px-3 text-sm transition-colors ${
                isActive(pathname, href)
                  ? "border-amber-500/25 bg-amber-500/8 text-amber-300"
                  : "border-transparent text-zinc-400 hover:border-white/8 hover:bg-white/[0.025] hover:text-zinc-100"
              }`}
            >
              <Icon size={16} strokeWidth={1.7} />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </nav>

      <div className="border-t border-white/8 p-3">
        <div className="flex h-12 items-center gap-3 border border-white/8 bg-[#111113] px-3">
          <span className="cortex-ring text-emerald-400" />
          <div className="min-w-0">
            <p className="text-xs text-zinc-200">Core local</p>
            <p className="mono truncate text-[9px] uppercase text-zinc-600">Sin proveedor activo</p>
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
        className="mobile-drawer fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col border-r border-white/8 bg-[#0d0d0f] lg:hidden"
        data-open={menuOpen}
        id="mobile-navigation"
        role="dialog"
        aria-modal={menuOpen}
        aria-label="Navegación principal"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        onClick={handleDrawerClick}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="press-feedback absolute right-3 top-3 grid size-10 place-items-center text-zinc-400"
          aria-label="Cerrar menú"
          onClick={() => closeMenu()}
        >
          <X size={18} />
        </button>
        {navigation}
      </aside>

      <main className="main-landmark min-w-0 lg:col-start-2" tabIndex={-1}>
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/8 bg-[#0a0a0b]/95 px-4 backdrop-blur lg:px-6">
          <button
            ref={menuButtonRef}
            type="button"
            className="press-feedback grid size-10 place-items-center border border-white/8 text-zinc-300 lg:hidden"
            aria-label="Abrir menú"
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={18} />
          </button>
          <div className="hidden items-center gap-2 lg:flex">
            <Activity size={14} className="text-emerald-400" />
            <span className="mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
              Core / conectado
            </span>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <span className="mono hidden text-[10px] text-zinc-600 sm:inline">LOCAL / 192.168.100.7</span>
            <span className="size-8 border border-white/10 bg-zinc-800" aria-label="Cuenta propietaria" />
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
