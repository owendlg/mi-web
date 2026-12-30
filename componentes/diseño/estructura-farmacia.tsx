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

export function EstructuraFarmacia({ children }: Readonly<{ children: React.ReactNode }>) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-[#ffffff] text-[#172b4d]">
      <header className="sticky top-0 z-40 mx-auto max-w-[1480px] px-3 pt-3 sm:px-6">
        <div className="relative rounded-md border border-[#dce5ef] bg-[#ffffff]/95 shadow-[0_14px_45px_-30px_rgba(24,54,77,.42)] backdrop-blur-xl">
          <div className="mx-auto flex min-h-[76px] items-center justify-between gap-3 px-4 sm:px-7">
            <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="FarMaDon, inicio">
              <span className="grid size-11 place-items-center rounded-md bg-[#0056b3] text-[#ffffff]"><HeartPulse size={22} strokeWidth={1.8} /></span>
              <span className="leading-tight">
                <span className="block font-[family-name:var(--fuente-titulos)] text-[23px] font-semibold tracking-[-.055em] text-[#172b4d]">FARMA<span className="text-[#0056b3]">DON</span></span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 xl:flex" aria-label="Navegación principal">
              {links.map(({ href, label }) => <Link key={href} href={href} className="rounded-md px-4 py-3 text-[11px] font-semibold text-[#52647a] transition-colors hover:bg-[#eaf3ff] hover:text-[#0056b3]">{label}</Link>)}
            </nav>

            <div className="flex items-center gap-2">
              <Link href="/#servicios" className="hidden rounded-md px-3 py-2 text-[11px] font-semibold text-[#52647a] transition hover:text-[#0056b3] sm:inline-flex">¿Necesitas ayuda?</Link>
              <Link href="/#catalogo" className="inline-flex h-11 items-center gap-2 rounded-md bg-[#0056b3]/95 px-5 text-[11px] font-semibold text-white backdrop-blur-sm transition hover:bg-[#0056b3]/85"><ShoppingBag size={15} /><span className="hidden sm:inline">Comprar ahora</span></Link>
              <button type="button" className="grid size-10 place-items-center rounded-md border border-[#dce5ef] text-[#0056b3] xl:hidden" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
            </div>
          </div>
          {menuOpen && <nav className="border-t border-[#dce5ef] px-3 pb-3 pt-2 xl:hidden" aria-label="Navegación móvil">{links.map(({ href, label, icon: Icon }) => <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-md px-3 py-3 text-sm font-semibold text-[#52647a] hover:bg-[#eaf3ff]"><Icon size={16} />{label}</Link>)}</nav>}
        </div>
      </header>
      <main className="min-w-0">{children}</main>
      <footer className="border-t border-[#dce5ef] bg-[#f3f5f8]">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-5 px-4 py-10 sm:px-7 md:flex-row md:items-center md:justify-between lg:px-10">
          <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-md bg-[#0056b3] text-[#ffffff]"><HeartPulse size={19} /></span><div><p className="font-[family-name:var(--fuente-titulos)] text-xl font-semibold text-[#172b4d]">FarMaDon</p><p className="text-[10px] text-[#718096]">Cuidado que inspira.</p></div></div>
          <p className="max-w-xl text-[10px] leading-5 text-[#52647a]">Tienda demostrativa. La disponibilidad, los precios, la venta de medicamentos y los servicios farmacéuticos deberán validarse antes de operar comercialmente.</p>
          <p className="text-[10px] font-medium text-[#9a8d82]">© {new Date().getFullYear()} FarMaDon</p>
        </div>
      </footer>
    </div>
  );
}
