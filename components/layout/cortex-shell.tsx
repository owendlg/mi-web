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
import { useEffect, useState } from "react";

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

  useEffect(() => setMenuOpen(false), [pathname]);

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
              className={`flex h-10 items-center gap-3 border px-3 text-sm transition-colors ${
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
              className={`flex h-10 items-center gap-3 border px-3 text-sm transition-colors ${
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

      {menuOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          aria-label="Cerrar navegación"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col border-r border-white/8 bg-[#0d0d0f] transition-transform duration-200 ease-out lg:hidden ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          type="button"
          className="absolute right-3 top-3 grid size-10 place-items-center text-zinc-400"
          aria-label="Cerrar menú"
          onClick={() => setMenuOpen(false)}
        >
          <X size={18} />
        </button>
        {navigation}
      </aside>

      <main className="min-w-0 lg:col-start-2">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/8 bg-[#0a0a0b]/95 px-4 backdrop-blur lg:px-6">
          <button
            type="button"
            className="grid size-10 place-items-center border border-white/8 text-zinc-300 lg:hidden"
            aria-label="Abrir menú"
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
