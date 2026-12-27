"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartPulse, Menu, PackageSearch, ShoppingBag, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { href: "/#inicio", label: "Inicio", icon: HeartPulse },
  { href: "/#catalogo", label: "Catálogo", icon: PackageSearch },
  { href: "/#ofertas", label: "Ofertas", icon: Sparkles },
  { href: "/#servicios", label: "Servicios", icon: ShoppingBag },
];

export function CortexShell({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <div className="min-h-dvh bg-[var(--canvas)] text-[var(--text)]">
      <div className="bg-emerald-950 px-4 py-2 text-center text-xs font-medium tracking-wide text-emerald-50">
        Envíos y atención cercana para cuidar de ti y de tu familia
      </div>
      <header className="sticky top-0 z-40 border-b border-emerald-950/10 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="FarmaNova, inicio">
            <span className="grid size-11 place-items-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-900/15">
              <HeartPulse size={23} strokeWidth={2.2} />
            </span>
            <span className="leading-tight">
              <span className="block text-xl font-black tracking-tight text-slate-900">Farma<span className="text-emerald-600">Nova</span></span>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">Tu bienestar, más cerca</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
            {links.map(({ href, label }) => (
              <Link key={href} href={href} className="rounded-full px-4 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-emerald-50 hover:text-emerald-700">
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href="tel:+573000000000" className="hidden rounded-full border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:border-emerald-300 hover:text-emerald-700 sm:inline-flex">
              ¿Necesitas ayuda?
            </a>
            <Link href="/#catalogo" className="inline-flex h-11 items-center gap-2 rounded-full bg-emerald-600 px-4 text-sm font-bold text-white shadow-lg shadow-emerald-900/10 transition hover:bg-emerald-700">
              <ShoppingBag size={17} />
              <span className="hidden sm:inline">Comprar</span>
            </Link>
            <button type="button" className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-700 lg:hidden" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-slate-100 bg-white px-4 py-3 lg:hidden" aria-label="Navegación móvil">
            {links.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-emerald-50">
                <Icon size={17} className="text-emerald-600" /> {label}
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main className="min-w-0">{children}</main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-4 py-9 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-emerald-600 text-white"><HeartPulse size={19} /></span>
            <div><p className="font-extrabold text-slate-900">FarmaNova</p><p className="text-xs text-slate-500">Tu bienestar, más cerca.</p></div>
          </div>
          <p className="max-w-xl text-xs leading-5 text-slate-500">Tienda demostrativa. La disponibilidad, los precios, la venta de medicamentos y los servicios farmacéuticos deberán validarse antes de operar comercialmente.</p>
          <p className="text-xs font-medium text-slate-400">© {new Date().getFullYear()} FarmaNova</p>
        </div>
      </footer>
    </div>
  );
}
