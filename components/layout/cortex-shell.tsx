"use client";

import Link from "next/link";
import { HeartPulse, Menu, PackageSearch, ShoppingBag, Sparkles, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/#inicio", label: "Inicio", icon: HeartPulse },
  { href: "/#catalogo", label: "Cosmética y cuidado", icon: PackageSearch },
  { href: "/#ofertas", label: "Colecciones", icon: Sparkles },
  { href: "/#servicios", label: "Servicios", icon: ShoppingBag },
];

export function CortexShell({ children }: Readonly<{ children: React.ReactNode }>) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-[#f6fafc] text-[#1e2e3b]">
      <div className="bg-[#18364d] px-4 py-2.5 text-center text-[9px] font-semibold uppercase tracking-[.2em] text-[#eaf3f7] sm:text-[10px]">
        Un detalle para ti · descubre una nueva forma de cuidarte
      </div>
      <header className="sticky top-0 z-40 mx-auto max-w-[1480px] px-3 pt-3 sm:px-6">
        <div className="relative rounded-[1.35rem] border border-[#dce8ee] bg-[#f6fafc]/95 shadow-[0_14px_45px_-30px_rgba(24,54,77,.42)] backdrop-blur-xl">
          <div className="mx-auto flex min-h-[76px] items-center justify-between gap-3 px-4 sm:px-7">
            <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="FarmaNova, inicio">
              <span className="grid size-11 place-items-center rounded-2xl bg-[#18364d] text-[#a7c7d2]"><HeartPulse size={22} strokeWidth={1.8} /></span>
              <span className="leading-tight">
                <span className="block font-serif text-[23px] font-semibold tracking-[-.055em] text-[#1e2e3b]">Farma<span className="text-[#3b8290]">Nova</span></span>
                <span className="hidden text-[8px] font-semibold uppercase tracking-[.2em] text-[#81939d] sm:block">Cuidado que inspira</span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 xl:flex" aria-label="Navegación principal">
              {links.map(({ href, label }) => <Link key={href} href={href} className="rounded-full px-4 py-3 text-[11px] font-semibold text-[#607482] transition-colors hover:bg-[#e5f0f4] hover:text-[#18364d]">{label}</Link>)}
            </nav>

            <div className="flex items-center gap-2">
              <Link href="/#servicios" className="hidden rounded-full px-3 py-2 text-[11px] font-semibold text-[#607482] transition hover:text-[#3b8290] sm:inline-flex">¿Necesitas ayuda?</Link>
              <Link href="/#catalogo" className="inline-flex h-11 items-center gap-2 rounded-full bg-[#18364d] px-5 text-[11px] font-semibold text-white transition hover:bg-[#315b73]"><ShoppingBag size={15} /><span className="hidden sm:inline">Comprar ahora</span></Link>
              <button type="button" className="grid size-10 place-items-center rounded-full border border-[#dce8ee] text-[#18364d] xl:hidden" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
            </div>
          </div>
          {menuOpen && <nav className="border-t border-[#dce8ee] px-3 pb-3 pt-2 xl:hidden" aria-label="Navegación móvil">{links.map(({ href, label, icon: Icon }) => <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#607482] hover:bg-[#e5f0f4]"><Icon size={16} />{label}</Link>)}</nav>}
        </div>
      </header>
      <main className="min-w-0">{children}</main>
      <footer className="border-t border-[#dce8ee] bg-[#eaf3f7]">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-5 px-4 py-10 sm:px-7 md:flex-row md:items-center md:justify-between lg:px-10">
          <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-2xl bg-[#18364d] text-[#a7c7d2]"><HeartPulse size={19} /></span><div><p className="font-serif text-xl font-semibold text-[#1e2e3b]">FarmaNova</p><p className="text-[10px] text-[#81939d]">Cuidado que inspira.</p></div></div>
          <p className="max-w-xl text-[10px] leading-5 text-[#718592]">Tienda demostrativa. La disponibilidad, los precios, la venta de medicamentos y los servicios farmacéuticos deberán validarse antes de operar comercialmente.</p>
          <p className="text-[10px] font-medium text-[#9a8d82]">© {new Date().getFullYear()} FarmaNova</p>
        </div>
      </footer>
    </div>
  );
}
