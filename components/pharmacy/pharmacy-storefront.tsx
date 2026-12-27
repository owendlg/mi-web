"use client";

import { useMemo, useState, type MouseEvent } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowRight, Bandage, Clock3, Droplets, Heart, HeartPulse, Minus, PackageCheck, Plus, Search, ShieldCheck, ShoppingBag, Sparkles, Sun, Truck, X } from "lucide-react";
import { toast } from "sonner";
import { CortexShell } from "@/components/layout/cortex-shell";

type Product = {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  oldPrice?: number;
  label?: string;
  icon: typeof HeartPulse;
  tone: string;
};

const products: Product[] = [
  { id: 1, name: "Protector solar FPS 50+", description: "Protección diaria para rostro y cuerpo · 50 ml", category: "Cuidado personal", price: 42900, oldPrice: 51900, label: "Más vendido", icon: Sun, tone: "bg-amber-50 text-amber-600" },
  { id: 2, name: "Kit de primeros auxilios", description: "Elementos básicos para tu botiquín en casa", category: "Botiquín", price: 32900, icon: Bandage, tone: "bg-rose-50 text-rose-600" },
  { id: 3, name: "Gel antibacterial", description: "Limpieza de manos · presentación 250 ml", category: "Higiene", price: 8900, oldPrice: 10900, label: "Oferta", icon: Droplets, tone: "bg-sky-50 text-sky-600" },
  { id: 4, name: "Termómetro digital", description: "Medición de temperatura de uso doméstico", category: "Botiquín", price: 24900, icon: HeartPulse, tone: "bg-emerald-50 text-emerald-700" },
  { id: 5, name: "Crema humectante", description: "Hidratación diaria para piel · 200 ml", category: "Cuidado personal", price: 21900, icon: Sparkles, tone: "bg-violet-50 text-violet-600" },
  { id: 6, name: "Suero oral", description: "Solución de rehidratación oral · consultar indicaciones", category: "Bienestar", price: 6500, icon: Droplets, tone: "bg-cyan-50 text-cyan-700" },
];

const categories = ["Todos", "Botiquín", "Cuidado personal", "Higiene", "Bienestar"];
const money = (value: number) => new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(value);

export function PharmacyStorefront() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);

  const filtered = useMemo(() => products.filter((product) => {
    const matchesCategory = category === "Todos" || product.category === category;
    const matchesQuery = `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  }), [category, query]);

  const cartItems = products.filter((product) => (cart[product.id] ?? 0) > 0);
  const cartCount = Object.values(cart).reduce((sum, amount) => sum + amount, 0);
  const total = cartItems.reduce((sum, product) => sum + product.price * cart[product.id], 0);

  function addToCart(product: Product) {
    setCart((current) => ({ ...current, [product.id]: (current[product.id] ?? 0) + 1 }));
    toast.success(`${product.name} agregado al carrito`);
  }

  function changeQuantity(id: number, amount: number) {
    setCart((current) => {
      const next = { ...current, [id]: Math.max(0, (current[id] ?? 0) + amount) };
      if (next[id] === 0) delete next[id];
      return next;
    });
  }

  return (
    <MotionConfig reducedMotion="user">
    <CortexShell>
      <section id="inicio" className="relative isolate overflow-hidden bg-[#f0f8f3]">
        <div className="pointer-events-none absolute -right-20 -top-32 size-[520px] rounded-full bg-emerald-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-52 left-[30%] size-[420px] rounded-full bg-teal-100/70 blur-3xl" />
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-24">
          <motion.div className="max-w-2xl" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}>
            <h1 className="mt-0 text-balance text-5xl font-black leading-[1.02] tracking-[-0.035em] text-slate-950 sm:text-6xl lg:text-[4.5rem]">Cuidarte bien, <span className="text-emerald-600">se siente bien.</span></h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">Encuentra productos de farmacia, cuidado personal y bienestar en un solo lugar. Lo que necesitas para sentirte bien, más cerca de ti.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <motion.a href="#catalogo" whileTap={{ scale: 0.97 }} className="inline-flex h-12 items-center gap-3 rounded-full bg-emerald-600 px-6 text-sm font-bold text-white shadow-xl shadow-emerald-900/15 transition-colors hover:bg-emerald-700">Explorar productos <ArrowRight size={17} /></motion.a>
              <motion.a href="#servicios" whileTap={{ scale: 0.97 }} className="inline-flex h-12 items-center rounded-full border border-slate-300 bg-white/70 px-6 text-sm font-bold text-slate-700 transition-colors hover:border-emerald-400 hover:text-emerald-700">Conoce nuestros servicios</motion.a>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-emerald-900/10 pt-6">
              <div><ShieldCheck className="mb-2 text-emerald-700" size={20} /><p className="text-xs font-bold text-slate-800">Compra segura</p><p className="mt-1 text-[11px] text-slate-500">Experiencia protegida</p></div>
              <div><PackageCheck className="mb-2 text-emerald-700" size={20} /><p className="text-xs font-bold text-slate-800">Fácil de encontrar</p><p className="mt-1 text-[11px] text-slate-500">Todo más organizado</p></div>
              <div><HeartPulse className="mb-2 text-emerald-700" size={20} /><p className="text-xs font-bold text-slate-800">Bienestar primero</p><p className="mt-1 text-[11px] text-slate-500">Cuidarte es la meta</p></div>
            </div>
          </motion.div>
          <motion.div className="relative mx-auto w-full max-w-[560px]" initial={{ opacity: 0, y: 30, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}>
            <div className="absolute inset-8 rounded-[3rem] bg-emerald-300/40 blur-2xl" />
            <motion.div whileHover={{ rotateX: 1.5, rotateY: -1.5, y: -3 }} transition={{ type: "spring", stiffness: 220, damping: 24 }} className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-white p-5 shadow-[0_35px_90px_-35px_rgba(6,78,59,.28)] sm:p-7">
              <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">Selección para ti</span><span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-700">BIENESTAR</span></div>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <motion.div whileHover={{ y: -5, scale: 1.015 }} transition={{ type: "spring", stiffness: 280, damping: 24 }} className="flex min-h-48 flex-col justify-between rounded-3xl bg-emerald-50 p-5"><div className="grid size-14 place-items-center rounded-2xl bg-white text-emerald-600 shadow-sm"><Sun size={30} /></div><div><p className="text-sm font-extrabold text-slate-900">Protección diaria</p><p className="mt-1 text-xs text-slate-500">Cuida tu piel cada día</p></div></motion.div>
                <motion.div whileHover={{ y: -5, scale: 1.015 }} transition={{ type: "spring", stiffness: 280, damping: 24 }} className="mt-8 flex min-h-48 flex-col justify-between rounded-3xl bg-sky-50 p-5"><div className="grid size-14 place-items-center rounded-2xl bg-white text-sky-600 shadow-sm"><Droplets size={30} /></div><div><p className="text-sm font-extrabold text-slate-900">Higiene y cuidado</p><p className="mt-1 text-xs text-slate-500">Pequeños hábitos, gran cambio</p></div></motion.div>
                <motion.div whileHover={{ y: -5, scale: 1.015 }} transition={{ type: "spring", stiffness: 280, damping: 24 }} className="flex min-h-40 flex-col justify-between rounded-3xl bg-rose-50 p-5"><div className="grid size-14 place-items-center rounded-2xl bg-white text-rose-600 shadow-sm"><Bandage size={28} /></div><div><p className="text-sm font-extrabold text-slate-900">Tu botiquín</p><p className="mt-1 text-xs text-slate-500">Lo esencial a mano</p></div></motion.div>
                <motion.div whileHover={{ y: -5, scale: 1.015 }} transition={{ type: "spring", stiffness: 280, damping: 24 }} className="mt-[-2rem] flex min-h-40 flex-col justify-between rounded-3xl bg-violet-50 p-5"><div className="grid size-14 place-items-center rounded-2xl bg-white text-violet-600 shadow-sm"><HeartPulse size={28} /></div><div><p className="text-sm font-extrabold text-slate-900">Bienestar diario</p><p className="mt-1 text-xs text-slate-500">Piensa en ti</p></div></motion.div>
              </div>
              <div className="mt-5 flex items-center gap-3 rounded-2xl bg-slate-950 px-4 py-3 text-white"><span className="grid size-9 place-items-center rounded-xl bg-emerald-500"><Heart size={18} /></span><div><p className="text-xs font-bold">Tu salud merece atención</p><p className="mt-0.5 text-[10px] text-slate-400">Compra con información clara y responsable</p></div></div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-slate-100 bg-white">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.45 }} className="mx-auto grid max-w-[1440px] gap-5 px-4 py-5 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3"><Truck className="text-emerald-600" size={21} /><div><p className="text-xs font-bold text-slate-800">Opciones de entrega</p><p className="text-[11px] text-slate-500">Consulta cobertura y disponibilidad</p></div></div>
          <div className="flex items-center gap-3"><ShieldCheck className="text-emerald-600" size={21} /><div><p className="text-xs font-bold text-slate-800">Compra con confianza</p><p className="text-[11px] text-slate-500">Información clara en cada producto</p></div></div>
          <div className="flex items-center gap-3"><Clock3 className="text-emerald-600" size={21} /><div><p className="text-xs font-bold text-slate-800">Atención cercana</p><p className="text-[11px] text-slate-500">Estamos para orientarte</p></div></div>
        </motion.div>
      </section>

      <section id="catalogo" className="mx-auto max-w-[1440px] scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">Nuestra selección</p><h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Encuentra lo que necesitas</h2><p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">Explora productos para tu cuidado diario, tu botiquín y tu bienestar.</p></div>
          <div className="relative w-full md:max-w-sm"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar productos..." aria-label="Buscar productos" className="h-12 w-full rounded-full border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" /></div>
        </div>
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-bold transition ${category === item ? "bg-emerald-600 text-white shadow-md shadow-emerald-900/10" : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700"}`}>{item}</button>)}
        </div>
        <motion.div layout className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((product) => {
            const Icon = product.icon;
            return <motion.article key={product.id} layout initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.98 }} whileHover={{ y: -4 }} transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }} className="group overflow-hidden rounded-[1.6rem] border border-slate-200/80 bg-white">
              <div className="relative flex h-48 items-center justify-center bg-[#f6faf7]">
                <motion.div whileHover={{ rotate: -4, scale: 1.06 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className={`grid size-28 place-items-center rounded-[2rem] ${product.tone}`}><Icon size={52} strokeWidth={1.35} /></motion.div>
                {product.label && <span className="absolute left-4 top-4 rounded-full bg-emerald-600 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wide text-white">{product.label}</span>}
                <motion.button type="button" whileTap={{ scale: 0.88 }} aria-label={favorites.includes(product.id) ? "Quitar de favoritos" : "Agregar a favoritos"} onClick={() => setFavorites((current) => current.includes(product.id) ? current.filter((id) => id !== product.id) : [...current, product.id])} className={`absolute right-4 top-4 grid size-9 place-items-center rounded-full border bg-white transition ${favorites.includes(product.id) ? "border-rose-200 text-rose-500" : "border-slate-200 text-slate-400 hover:text-rose-500"}`}><Heart size={16} fill={favorites.includes(product.id) ? "currentColor" : "none"} /></motion.button>
              </div>
              <div className="p-5">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.13em] text-emerald-700">{product.category}</p>
                <h3 className="mt-2 text-base font-extrabold text-slate-900">{product.name}</h3>
                <p className="mt-1 min-h-10 text-xs leading-5 text-slate-500">{product.description}</p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div><p className="text-lg font-black tracking-tight text-slate-900">{money(product.price)}</p>{product.oldPrice && <p className="text-[11px] text-slate-400 line-through">{money(product.oldPrice)}</p>}</div>
                  <motion.button type="button" onClick={() => addToCart(product)} whileTap={{ scale: 0.96 }} className="inline-flex h-10 items-center gap-2 rounded-full bg-slate-950 px-4 text-xs font-bold text-white transition-colors hover:bg-emerald-700"><Plus size={15} /> Agregar</motion.button>
                </div>
              </div>
            </motion.article>;
          })}
          </AnimatePresence>
        </motion.div>
        {filtered.length === 0 && <div className="rounded-3xl border border-dashed border-slate-300 py-16 text-center"><Search className="mx-auto text-slate-300" size={28} /><p className="mt-3 font-bold text-slate-700">No encontramos productos</p><p className="mt-1 text-sm text-slate-500">Prueba con otro nombre o categoría.</p></div>}
        <p className="mt-6 text-[11px] leading-5 text-slate-400">Catálogo, referencias y precios ilustrativos para desarrollo. No constituyen una oferta comercial ni sustituyen la orientación de un profesional de salud.</p>
      </section>

      <motion.section id="ofertas" className="scroll-mt-28 bg-emerald-950 text-white" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.45 }}>
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-7 px-4 py-12 sm:px-6 md:flex-row md:items-center lg:px-8 lg:py-14">
          <div className="max-w-2xl"><span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-300"><Sparkles size={15} /> Especial para ti</span><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Pequeños cuidados, grandes hábitos.</h2><p className="mt-3 text-sm leading-6 text-emerald-100/70">Descubre productos seleccionados para acompañar tu rutina de bienestar.</p></div>
          <motion.a href="#catalogo" whileTap={{ scale: 0.97 }} className="inline-flex h-12 shrink-0 items-center gap-3 rounded-full bg-white px-6 text-sm font-extrabold text-emerald-950 transition-colors hover:bg-emerald-100">Ver selección <ArrowRight size={17} /></motion.a>
        </div>
      </motion.section>

      <section id="servicios" className="mx-auto max-w-[1440px] scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center"><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">Estamos contigo</p><h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">Una experiencia pensada para cuidarte</h2><p className="mt-3 text-sm leading-6 text-slate-500">Queremos que encontrar lo que buscas sea fácil, claro y confiable.</p></div>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {[{icon:Search,title:"Encuentra fácilmente",body:"Busca y organiza productos por categoría."},{icon:ShoppingBag,title:"Arma tu compra",body:"Agrega productos al carrito y revisa tu selección."},{icon:HeartPulse,title:"Información responsable",body:"Consulta siempre las indicaciones y recomendaciones profesionales."}].map(({icon:Icon,title,body})=><motion.div key={title} whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 280, damping: 24 }} className="rounded-3xl border border-slate-200 bg-white p-6"><span className="grid size-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-700"><Icon size={21}/></span><h3 className="mt-5 font-extrabold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{body}</p></motion.div>)}
        </div>
      </section>

      <motion.button type="button" onClick={() => setCartOpen(true)} whileTap={{ scale: 0.96 }} className="fixed bottom-5 right-5 z-40 inline-flex h-14 items-center gap-3 rounded-full bg-emerald-600 px-5 text-sm font-extrabold text-white shadow-2xl shadow-emerald-950/25 transition-colors hover:bg-emerald-700" aria-label={`Abrir carrito, ${cartCount} productos`}>
        <span className="relative"><ShoppingBag size={20}/>{cartCount > 0 && <span className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full bg-white text-[10px] font-black text-emerald-700">{cartCount}</span>}</span> Mi carrito <span className="hidden sm:inline">· {money(total)}</span>
      </motion.button>

      <AnimatePresence>
      {cartOpen && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-sm" role="presentation" onClick={() => setCartOpen(false)}>
        <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 320, damping: 34 }} role="dialog" aria-modal="true" aria-label="Tu carrito" onClick={(event: MouseEvent<HTMLDivElement>) => event.stopPropagation()} className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5"><div><p className="text-lg font-black text-slate-900">Tu carrito</p><p className="text-xs text-slate-500">{cartCount} producto(s) seleccionados</p></div><button type="button" onClick={() => setCartOpen(false)} aria-label="Cerrar carrito" className="grid size-10 place-items-center rounded-full bg-slate-100 text-slate-600"><X size={18}/></button></div>
          <div className="flex-1 overflow-y-auto px-6 py-5">
            {cartItems.length === 0 ? <div className="py-20 text-center"><ShoppingBag className="mx-auto text-slate-300" size={34}/><p className="mt-4 font-bold text-slate-800">Tu carrito está vacío</p><p className="mt-1 text-sm text-slate-500">Agrega productos del catálogo para comenzar.</p></div> : <div className="space-y-4">{cartItems.map((product)=>{const Icon=product.icon;return <div key={product.id} className="flex gap-4 border-b border-slate-100 pb-4"><span className={`grid size-14 shrink-0 place-items-center rounded-2xl ${product.tone}`}><Icon size={25}/></span><div className="min-w-0 flex-1"><p className="text-sm font-bold text-slate-900">{product.name}</p><p className="mt-1 text-xs text-slate-500">{money(product.price)}</p><div className="mt-3 flex items-center gap-3"><button type="button" onClick={()=>changeQuantity(product.id,-1)} className="grid size-7 place-items-center rounded-full border border-slate-200 text-slate-600" aria-label="Restar uno"><Minus size={13}/></button><span className="text-xs font-bold text-slate-800">{cart[product.id]}</span><button type="button" onClick={()=>changeQuantity(product.id,1)} className="grid size-7 place-items-center rounded-full border border-slate-200 text-slate-600" aria-label="Agregar uno más"><Plus size={13}/></button></div></div><p className="text-sm font-extrabold text-slate-900">{money(product.price*cart[product.id])}</p></div>})}</div>}
          </div>
          <div className="border-t border-slate-100 px-6 py-5"><div className="flex items-center justify-between"><span className="text-sm font-semibold text-slate-500">Subtotal ilustrativo</span><span className="text-xl font-black text-slate-950">{money(total)}</span></div><button type="button" disabled={cartItems.length===0} onClick={()=>toast.info("El proceso de pedidos y pagos se habilitará en una siguiente etapa.")} className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-600 text-sm font-extrabold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40">Continuar <ArrowRight size={17}/></button><p className="mt-3 text-center text-[10px] leading-4 text-slate-400">Demostración: no se procesa ningún pedido ni pago real.</p></div>
        </motion.aside>
      </motion.div>}
      </AnimatePresence>
    </CortexShell>
    </MotionConfig>
  );
}
