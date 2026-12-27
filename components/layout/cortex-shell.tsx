"use client";

import Link from "next/link";
import { HeartPulse, Menu, PackageSearch, ShoppingBag, Sparkles, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/#inicio", label: "Inicio", icon: HeartPulse },
  { href: "/#catalogo", label: "Catálogo", icon: PackageSearch },
  { href: "/#ofertas", label: "Bienestar", icon: Sparkles },
  { href: "/#servicios", label: "Servicios", icon: ShoppingBag },
];

export function CortexShell({ children }: Readonly<{ children: React.ReactNode }>) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-[#faf9f6] text-[#173a36]">
      <div className="bg-[#173a36] px-4 py-2 text-center text-[10px] font-medium tracking-[.12em] text-[#e2ebe3] sm:text-xs">
        CUIDADO CERCANO, INFORMACIÓN CLARA Y BIENESTAR COTIDIANO
      </div>
      <header className="sticky top-3 z-40 mx-auto -mb-[76px] max-w-[1440px] px-3 pt-3 sm:px-6">
        <div className="relative rounded-full border border-white/70 bg-[#faf9f6]/85 shadow-[0_12px_38px_-24px_rgba(23,58,54,.45)] backdrop-blur-2xl">
          <div className="mx-auto flex h-[66px] items-center justify-between gap-3 px-3 sm:px-5">
            <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="FarmaNova, inicio">
              <span className="grid size-10 place-items-center rounded-full bg-[#244b42] text-white"><HeartPulse size={21} strokeWidth={1.9} /></span>
              <span className="leading-tight">
                <span className="block font-serif text-[19px] tracking-[-.04em] text-[#173a36]">FarmaNova</span>
                <span className="hidden text-[8px] font-semibold uppercase tracking-[.17em] text-[#82948a] sm:block">Tu bienestar, más cerca</span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
              {links.map(({ href, label }) => <Link key={href} href={href} className="rounded-full px-4 py-2.5 text-xs font-semibold text-[#61766d] transition-colors hover:bg-[#eaf0e9] hover:text-[#244b42]">{label}</Link>)}
            </nav>

            <div className="flex items-center gap-2">
              <Link href="/#servicios" className="hidden rounded-full px-3 py-2 text-xs font-semibold text-[#61766d] transition hover:text-[#244b42] sm:inline-flex">¿Necesitas ayuda?</Link>
              <Link href="/#catalogo" className="inline-flex h-10 items-center gap-2 rounded-full bg-[#244b42] px-4 text-xs font-semibold text-white transition hover:bg-[#38665a]"><ShoppingBag size={15} /><span className="hidden sm:inline">Comprar</span></Link>
              <button type="button" className="grid size-10 place-items-center rounded-full border border-[#dfe5dd] text-[#36564f] lg:hidden" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
            </div>
          </div>
          {menuOpen && <nav className="border-t border-[#e6eae3] px-3 pb-3 pt-2 lg:hidden" aria-label="Navegación móvil">{links.map(({ href, label, icon: Icon }) => <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#526c61] hover:bg-[#edf2eb]"><Icon size={16} />{label}</Link>)}</nav>}
        </div>
      </header>
      <main className="min-w-0 pt-[76px]">{children}</main>
      <footer className="border-t border-[#e4e8e1] bg-[#f3f3ed]">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-5 px-4 py-9 sm:px-7 md:flex-row md:items-center md:justify-between lg:px-10">
          <div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-full bg-[#244b42] text-white"><HeartPulse size={18} /></span><div><p className="font-serif text-lg text-[#24463e]">FarmaNova</p><p className="text-[10px] text-[#89978e]">Tu bienestar, más cerca.</p></div></div>
          <p className="max-w-xl text-[10px] leading-5 text-[#87948b]">Tienda demostrativa. La disponibilidad, los precios, la venta de medicamentos y los servicios farmacéuticos deberán validarse antes de operar comercialmente.</p>
          <p className="text-[10px] font-medium text-[#9aa59d]">© {new Date().getFullYear()} FarmaNova</p>
        </div>
      </footer>
    </div>
  );
}
