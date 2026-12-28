"use client";

import { useEffect, useMemo, useRef, useState, type ChangeEvent, type MouseEvent } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  ArrowRight, ArrowUpRight, Bandage, Check, Clock3,
  Droplets, FileText, Heart, HeartPulse, Leaf, Minus, PackageCheck, Plus,
  Search, ShieldCheck, ShoppingBag, Sparkles, Sun, Truck, UploadCloud, X,
} from "lucide-react";
import { toast } from "sonner";
import { CortexShell } from "@/components/layout/cortex-shell";

type Product = {
  id: number;
  name: string;
  detail: string;
  category: string;
  price: number;
  label?: string;
  icon: typeof HeartPulse;
  tint: string;
  visual: string;
  keywords: string[];
};

const products: Product[] = [
  { id: 1, name: "Protector solar FPS 50+", detail: "Protección diaria · 50 ml", category: "Dermocosmética", price: 42900, label: "Favorito", icon: Sun, tint: "bg-[#f3e9d9] text-[#9b7044]", visual: "from-[#f8ead6] to-[#ead3b5]", keywords: ["protección solar", "rostro", "piel", "sol"] },
  { id: 2, name: "Kit de primeros auxilios", detail: "Esenciales para el hogar", category: "Botiquín", price: 32900, icon: Bandage, tint: "bg-[#f7e8e0] text-[#a65e51]", visual: "from-[#f4e5df] to-[#e8c9c0]", keywords: ["primeros auxilios", "curaciones", "emergencia doméstica"] },
  { id: 3, name: "Gel antibacterial", detail: "Higiene de manos · 250 ml", category: "Cuidado Diario", price: 8900, label: "Esencial", icon: Droplets, tint: "bg-[#f5e9d8] text-[#477b72]", visual: "from-[#f8edcf] to-[#edc047]", keywords: ["higiene de manos", "limpieza", "manos"] },
  { id: 4, name: "Multivitamínico diario", detail: "Suplemento · 30 tabletas", category: "Vitaminas", price: 28900, icon: Sparkles, tint: "bg-[#f2e8d8] text-[#a47b3e]", visual: "from-[#f4ead9] to-[#e6d1aa]", keywords: ["vitaminas", "suplemento", "bienestar"] },
  { id: 5, name: "Crema humectante", detail: "Hidratación · 200 ml", category: "Dermocosmética", price: 21900, icon: Leaf, tint: "bg-[#fff2dc] text-[#63815b]", visual: "from-[#fff2dc] to-[#edc047]", keywords: ["piel seca", "hidratación", "piel", "humectación"] },
  { id: 6, name: "Termómetro digital", detail: "Uso doméstico", category: "Botiquín", price: 24900, icon: HeartPulse, tint: "bg-[#eee8f2] text-[#54738a]", visual: "from-[#eee8f2] to-[#d9cde4]", keywords: ["temperatura", "fiebre", "medición"] },
];

const categories = ["Todos", "Cuidado Diario", "Dermocosmética", "Vitaminas", "Botiquín"];
const suggestions = ["Piel seca", "Protección solar", "Higiene de manos", "Botiquín"];
const money = (value: number) => new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(value);
const reveal = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };

export function PharmacyStorefront() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [fileName, setFileName] = useState("");
  const [activePromo, setActivePromo] = useState(0);
  const [promoPaused, setPromoPaused] = useState(false);
  const uploadRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => products.filter((product) => {
    const matchesCategory = category === "Todos" || product.category === category;
    const searchable = `${product.name} ${product.detail} ${product.category} ${product.keywords.join(" ")}`.toLowerCase();
    const matchesQuery = searchable.includes(query.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  }), [category, query]);


  const promoSlides = [
    { eyebrow: "ESPECIAL DE TEMPORADA", title: "Pequeños cuidados, grandes beneficios.", description: "Explora productos esenciales para tu rutina diaria y encuentra tus favoritos en FarmaNova.", tag: "Selección destacada", note: "Cuidado diario", icon: HeartPulse, tint: "from-[#3f2b57] to-[#604477]" },
    { eyebrow: "DERMOCOSMÉTICA", title: "Tu piel merece un cuidado especial.", description: "Descubre opciones de hidratación y protección para acompañar tu rutina de cuidado personal.", tag: "Favoritos para tu piel", note: "Protección y bienestar", icon: Sun, tint: "from-[#a65e51] to-[#e18340]" },
    { eyebrow: "PROMOCIONES FARMANOVA", title: "Pronto, más razones para cuidarte.", description: "Este espacio estará dedicado a descuentos, novedades y productos seleccionados. Explora el catálogo disponible.", tag: "Novedades y descuentos", note: "Ofertas por descubrir", icon: Sparkles, tint: "from-[#8b6b3c] to-[#c49a45]" },
  ];

  useEffect(() => {
    if (promoPaused) return;
    const timer = window.setInterval(() => setActivePromo((current) => (current + 1) % promoSlides.length), 5000);
    return () => window.clearInterval(timer);
  }, [promoPaused, promoSlides.length]);

  function changePromo(direction: number) {
    setActivePromo((current) => (current + direction + promoSlides.length) % promoSlides.length);
  }

  const cartItems = products.filter((product) => (cart[product.id] ?? 0) > 0);
  const cartCount = Object.values(cart).reduce((sum, amount) => sum + amount, 0);
  const total = cartItems.reduce((sum, product) => sum + product.price * cart[product.id], 0);

  function addToCart(product: Product) {
    setCart((current) => ({ ...current, [product.id]: (current[product.id] ?? 0) + 1 }));
    toast.success("Añadido a tu bolsa", { description: product.name });
  }

  function changeQuantity(id: number, amount: number) {
    setCart((current) => {
      const next = { ...current, [id]: Math.max(0, (current[id] ?? 0) + amount) };
      if (next[id] === 0) delete next[id];
      return next;
    });
  }

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      toast.error("El archivo supera los 10 MB");
      event.target.value = "";
      return;
    }
    setFileName(file.name);
    toast.success("Fórmula seleccionada", { description: "La vista previa no envía el archivo a ningún servidor." });
  }

  return (
    <MotionConfig reducedMotion="user">
      <CortexShell>
        <div className="bg-[#fffdf8] text-[#2e2a2d]">
          <section id="inicio" className="relative isolate overflow-hidden bg-[#fffdf8] px-4 pb-16 pt-10 sm:px-7 lg:px-10 lg:pb-24 lg:pt-16">
            <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-24 h-[34rem] w-[34rem] rounded-full bg-[#f8edcf] blur-3xl" />
            <div className="relative mx-auto grid max-w-[1380px] items-center gap-10 lg:grid-cols-[.92fr_1.08fr] lg:gap-14">
              <motion.div initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }} className="relative z-10 max-w-[620px]">
                <motion.p variants={reveal} className="mb-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.2em] text-[#8b6b3c]"><span className="h-px w-7 bg-[#8b6b3c]" /> TU FARMACIA · SALUD · BIENESTAR</motion.p>
                <motion.h1 variants={reveal} className="font-serif text-[clamp(3.1rem,6.5vw,6rem)] leading-[.98] tracking-[-.055em] text-[#2e2a2d]">Tu farmacia de confianza, <em className="font-normal text-[#e18340]">más cerca.</em></motion.h1>
                <motion.p variants={reveal} className="mt-7 max-w-[510px] text-base leading-7 text-[#64756f] sm:text-lg">Encuentra medicamentos de venta libre, cuidado personal, dermocosmética y productos para tu bienestar en un solo lugar. FarmaNova te ayuda a encontrar lo que necesitas con información clara y atención cercana.</motion.p>
                <motion.div variants={reveal} className="mt-9 flex flex-wrap items-center gap-3">
                  <a href="#catalogo" className="group inline-flex h-13 items-center gap-4 rounded-full bg-[#3f2b57] px-6 text-sm font-semibold text-white shadow-lg shadow-[#3f2b57]/15 transition hover:bg-[#563b70]">Ver productos <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>
                  <a href="#servicios" className="inline-flex h-13 items-center gap-2 rounded-full border border-[#eadfce] px-6 text-sm font-semibold text-[#3f2b57] transition hover:border-[#e18340] hover:bg-[#fff8e9]">Nuestros servicios</a>
                </motion.div>
                <motion.div variants={reveal} className="mt-10 grid max-w-[510px] grid-cols-3 gap-3 border-t border-[#eadfce] pt-6">
                  <div className="flex flex-col gap-2"><span className="grid size-10 place-items-center rounded-xl bg-[#fff2dc] text-[#3f2b57]"><ShieldCheck size={19}/></span><span className="text-[11px] font-semibold leading-4 text-[#6e626d]">Compra informada</span></div>
                  <div className="flex flex-col gap-2"><span className="grid size-10 place-items-center rounded-xl bg-[#f8edcf] text-[#8b6b3c]"><PackageCheck size={19}/></span><span className="text-[11px] font-semibold leading-4 text-[#6e626d]">Productos para tu salud</span></div>
                  <div className="flex flex-col gap-2"><span className="grid size-10 place-items-center rounded-xl bg-[#f7e8e0] text-[#a65e51]"><HeartPulse size={19}/></span><span className="text-[11px] font-semibold leading-4 text-[#6e626d]">Bienestar diario</span></div>
                </motion.div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 24, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .75, ease: [.22, 1, .36, 1], delay: .12 }} className="relative mx-auto w-full max-w-[690px]">
                <div className="relative min-h-[440px] overflow-hidden rounded-[2rem] border border-[#eadfce] bg-[#f7eee2] p-5 shadow-[0_35px_90px_-45px_rgba(63,43,87,.38)] sm:min-h-[550px] sm:p-8">
                  <div aria-hidden="true" className="absolute inset-0 opacity-60" style={{ backgroundImage: "linear-gradient(135deg, rgba(255,253,248,.94), rgba(248,237,207,.55)), radial-gradient(#3f2b57 0.7px, transparent 0.7px)", backgroundSize: "auto, 19px 19px" }} />
                  <div className="absolute -right-20 -top-24 size-80 rounded-full border border-[#edc047]/60" />
                  <div className="absolute -right-4 -top-10 size-64 rounded-full border border-[#e18340]/25" />
                  <div className="relative z-10 flex items-center justify-between">
                    <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#8b6b3c]">FarmaNova · farmacia</p><p className="mt-2 font-serif text-2xl text-[#2e2a2d] sm:text-3xl">Salud a tu alcance.</p></div>
                    <span className="grid size-12 place-items-center rounded-2xl bg-[#3f2b57] text-[#edc047] shadow-lg"><HeartPulse size={24}/></span>
                  </div>

                  <div className="absolute inset-x-5 top-[23%] bottom-[15%] z-10 grid grid-cols-[1fr_1.12fr_1fr] gap-2 sm:inset-x-9 sm:gap-4">
                    <div className="flex flex-col justify-center gap-3 rounded-2xl border border-white/80 bg-white/65 p-2 shadow-sm backdrop-blur sm:p-4">
                      <div className="rounded-xl bg-[#fff2dc] p-3 text-center"><div className="mx-auto grid size-10 place-items-center rounded-lg bg-[#e18340] text-white"><Plus size={23}/></div><p className="mt-2 text-[8px] font-bold uppercase tracking-wider text-[#6e626d] sm:text-[10px]">Primeros auxilios</p></div>
                      <div className="rounded-xl bg-[#f8edcf] p-3 text-center"><div className="mx-auto h-12 w-8 rounded-md border border-[#e5c98c] bg-gradient-to-b from-white to-[#f4dca0] shadow-sm"/><p className="mt-2 text-[8px] font-bold uppercase tracking-wider text-[#6e626d] sm:text-[10px]">Cuidado diario</p></div>
                    </div>
                    <div className="flex flex-col justify-center gap-3 rounded-2xl border border-white/80 bg-white/75 p-2 shadow-md backdrop-blur sm:p-4">
                      <div className="rounded-xl bg-[#3f2b57] p-3 text-white"><div className="flex items-center justify-between"><span className="text-[8px] font-bold uppercase tracking-[.16em] text-[#edc047] sm:text-[10px]">Tu farmacia</span><HeartPulse size={16} className="text-[#edc047]"/></div><div className="mt-3 flex items-center justify-center"><div className="relative grid size-20 place-items-center rounded-2xl bg-white text-[#3f2b57] shadow-inner sm:size-28"><div className="absolute h-12 w-4 rounded-sm bg-[#e18340] sm:h-16"/><div className="absolute h-4 w-12 rounded-sm bg-[#e18340] sm:w-16"/></div></div><p className="mt-3 text-center font-serif text-lg text-white sm:text-xl">FarmaNova</p></div>
                      <div className="flex items-center justify-center gap-2 rounded-xl bg-[#fff8e9] px-2 py-3 text-center"><ShieldCheck size={16} className="shrink-0 text-[#8b6b3c]"/><span className="text-[8px] font-semibold text-[#6e626d] sm:text-[10px]">Orientación responsable</span></div>
                    </div>
                    <div className="flex flex-col justify-center gap-3 rounded-2xl border border-white/80 bg-white/65 p-2 shadow-sm backdrop-blur sm:p-4">
                      <div className="rounded-xl bg-[#f7e8e0] p-3 text-center"><div className="mx-auto grid size-10 place-items-center rounded-full bg-[#e18340] text-white"><HeartPulse size={20}/></div><p className="mt-2 text-[8px] font-bold uppercase tracking-wider text-[#6e626d] sm:text-[10px]">Bienestar</p></div>
                      <div className="rounded-xl bg-[#eee7f2] p-3 text-center"><div className="mx-auto flex h-8 w-12 items-center justify-center rounded-full border border-[#3f2b57]/20 bg-white"><span className="h-5 w-5 rounded-full bg-[#edc047]"/></div><p className="mt-2 text-[8px] font-bold uppercase tracking-wider text-[#6e626d] sm:text-[10px]">Vitaminas</p></div>
                    </div>
                  </div>

                  <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between rounded-2xl border border-white/80 bg-white/90 p-3 shadow-lg backdrop-blur sm:bottom-7 sm:left-7 sm:right-7 sm:p-4">
                    <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-[#f8edcf] text-[#3f2b57]"><Truck size={18}/></span><div><p className="text-xs font-semibold text-[#2e2a2d]">Tu farmacia, más cerca</p><p className="mt-1 text-[10px] text-[#82777d]">Consulta las opciones de atención y entrega.</p></div></div><ArrowUpRight size={18} className="text-[#e18340]"/>
                  </motion.div>
                </div>
                <div className="absolute -bottom-5 -left-3 hidden rounded-full border border-[#eadfce] bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[.14em] text-[#6e5a70] shadow-sm sm:block">Cuidado confiable para cada día</div>
              </motion.div>
            </div>
          </section>


          <section aria-label="Promociones y productos destacados" className="bg-[#fffdf8] px-4 pb-12 pt-5 sm:px-7 lg:px-10 lg:pb-16">
            <div className="mx-auto max-w-[1380px]">
              <div
                className="relative isolate overflow-hidden rounded-[2rem] shadow-[0_25px_70px_-42px_rgba(63,43,87,.55)]"
                onMouseEnter={() => setPromoPaused(true)}
                onMouseLeave={() => setPromoPaused(false)}
                onFocusCapture={() => setPromoPaused(true)}
                onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPromoPaused(false); }}
                onTouchStart={() => setPromoPaused(true)}
                onTouchEnd={() => setPromoPaused(false)}
              >
                <AnimatePresence mode="wait">
                  {promoSlides.map((slide, index) => index === activePromo && (
                    <motion.div key={index} initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -22 }} transition={{ duration: .42, ease: "easeOut" }} className={`relative min-h-[300px] overflow-hidden bg-gradient-to-br ${slide.tint} px-6 py-9 text-white sm:min-h-[340px] sm:px-12 sm:py-12 lg:px-16`}>
                      <div aria-hidden="true" className="absolute -right-12 -top-28 size-80 rounded-full border border-white/15 sm:right-12 sm:size-[26rem]" />
                      <div aria-hidden="true" className="absolute -bottom-36 right-[18%] size-72 rounded-full border border-white/10" />
                      <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1fr_auto]">
                        <div className="max-w-2xl">
                          <p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#f8d98a]">{slide.eyebrow}</p>
                          <h2 className="mt-4 max-w-xl font-serif text-4xl leading-[1.03] tracking-[-.035em] sm:text-5xl lg:text-6xl">{slide.title}</h2>
                          <p className="mt-5 max-w-lg text-sm leading-6 text-white/80 sm:text-base">{slide.description}</p>
                          <div className="mt-7 flex flex-wrap items-center gap-3">
                            <a href="#catalogo" className="inline-flex h-12 items-center gap-3 rounded-full bg-[#edc047] px-5 text-xs font-bold text-[#2e2a2d] transition hover:bg-white">Explorar productos <ArrowUpRight size={16}/></a>
                            <span className="rounded-full border border-white/30 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-white/90">{slide.tag}</span>
                          </div>
                        </div>
                        <div className="hidden md:flex md:justify-center">
                          <div className="grid size-44 place-items-center rounded-[2.5rem] border border-white/25 bg-white/10 shadow-2xl backdrop-blur-sm lg:size-56">
                            <slide.icon size={88} strokeWidth={1} className="text-[#f8d98a]"/>
                          </div>
                        </div>
                      </div>
                      <p className="absolute bottom-5 right-7 hidden text-[9px] font-semibold uppercase tracking-[.18em] text-white/55 sm:block">{slide.note}</p>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <div className="absolute bottom-5 left-6 z-20 flex items-center gap-2 sm:left-12">
                  {promoSlides.map((slide, index) => <button key={slide.eyebrow} type="button" onClick={() => setActivePromo(index)} aria-label={`Ver promoción ${index + 1}`} aria-current={activePromo === index} className={`h-1.5 rounded-full transition-all ${activePromo === index ? "w-8 bg-[#edc047]" : "w-3 bg-white/50 hover:bg-white"}`} />)}
                </div>
                <div className="absolute bottom-4 right-5 z-20 flex items-center gap-2 sm:bottom-5 sm:right-7">
                  <button type="button" onClick={() => changePromo(-1)} aria-label="Promoción anterior" className="grid size-9 place-items-center rounded-full border border-white/35 bg-black/10 text-white backdrop-blur transition hover:bg-white/20"><ArrowRight size={15} className="rotate-180"/></button>
                  <button type="button" onClick={() => changePromo(1)} aria-label="Siguiente promoción" className="grid size-9 place-items-center rounded-full border border-white/35 bg-black/10 text-white backdrop-blur transition hover:bg-white/20"><ArrowRight size={15}/></button>
                </div>
              </div>
              <p className="mt-3 text-right text-[10px] text-[#9a8d84]">Contenido promocional de demostración; descuentos y precios estarán sujetos a campañas reales.</p>
            </div>
          </section>

          <section className="border-y border-[#eadfce] bg-[#fff8e9] px-4 py-5 sm:px-7 lg:px-10">
            <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-4 text-xs text-[#64766e]">
              <span className="flex items-center gap-2"><Truck size={17} /> Opciones de entrega por cobertura</span>
              <span className="hidden h-5 w-px bg-[#d7ddd4] sm:block" />
              <span className="flex items-center gap-2"><ShieldCheck size={17} /> Información clara y responsable</span>
              <span className="hidden h-5 w-px bg-[#d7ddd4] sm:block" />
              <span className="flex items-center gap-2"><Clock3 size={17} /> Atención cercana</span>
            </div>
          </section>

          <section className="px-4 py-16 sm:px-7 lg:px-10 lg:py-24">
            <div className="mx-auto max-w-[1380px]">
              <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#e18340]">Encuentra tu camino</p><h2 className="mt-3 font-serif text-4xl tracking-[-.035em] text-[#2e2a2d] sm:text-5xl">Cuidarte empieza <em className="font-normal text-[#e18340]">por aquí.</em></h2></div>
                <p className="max-w-sm text-sm leading-6 text-[#6e626d]">Busca por nombre o explora nuestras categorías. Si tienes dudas sobre síntomas o tratamientos, consulta con un profesional de salud.</p>
              </div>

              <div className="relative mb-5">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-[#789087]" size={19} />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Busca productos, categorías o necesidades cotidianas..." aria-label="Buscar productos por nombre o categoría" className="h-[62px] w-full rounded-2xl border border-[#eadfce] bg-white pl-14 pr-5 text-sm text-[#2e2a2d] shadow-[0_10px_30px_-25px_rgba(23,58,54,.35)] outline-none transition placeholder:text-[#9aa69f] focus:border-[#e18340] focus:ring-4 focus:ring-[#e18340]/10" />
                {query && <button type="button" onClick={() => setQuery("")} className="absolute right-4 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-[#7b8e85] hover:bg-[#eef1eb]" aria-label="Limpiar búsqueda"><X size={16} /></button>}
              </div>
              <div className="mb-12 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[10px] font-semibold uppercase tracking-[.14em] text-[#94a198]">Explora:</span>
                {suggestions.map((term) => <button key={term} type="button" onClick={() => { setQuery(term); setCategory("Todos"); }} className="rounded-full border border-[#eadfce] bg-white px-3.5 py-2 text-[11px] font-medium text-[#6e626d] transition hover:border-[#e6bd72] hover:bg-[#fff8e9]">{term}</button>)}
              </div>

              <div id="catalogo" className="scroll-mt-28">
                <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div><p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#8a9a90]">Selección FarmaNova</p><h3 className="mt-2 font-serif text-3xl text-[#2e2a2d]">Lo esencial, bien elegido.</h3></div>
                  <div className="flex gap-1 overflow-x-auto rounded-full border border-[#eadfce] bg-white p-1">
                    {categories.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} className="relative shrink-0 rounded-full px-3.5 py-2.5 text-[10px] font-semibold transition-colors sm:px-4 sm:text-xs" style={{ color: category === item ? "#fff" : "#6e626d" }}>
                      {category === item && <motion.span layoutId="category-active" className="absolute inset-0 rounded-full bg-[#3f2b57]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                      <span className="relative z-10">{item}</span>
                    </button>)}
                  </div>
                </div>

                <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {filtered.map((product) => {
                      const Icon = product.icon;
                      const isFavorite = favorites.includes(product.id);
                      return <motion.article key={product.id} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: .2, ease: [.23, 1, .32, 1] }} className="group overflow-hidden rounded-[1.5rem] border border-[#eadfce] bg-white">
                        <div className={`relative flex h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br ${product.visual}`}>
                          <div className="absolute -right-8 -top-12 size-52 rounded-full border border-white/50" /><div className="absolute -right-1 -top-5 size-36 rounded-full border border-white/40" />
                          <motion.div whileHover={{ y: -5, rotate: -2 }} transition={{ type: "spring", stiffness: 260, damping: 22 }} className="relative grid size-32 place-items-center rounded-[2rem] border border-white/70 bg-white/65 shadow-[0_24px_40px_-28px_rgba(40,65,53,.45)] backdrop-blur"><Icon size={54} strokeWidth={1.15} className={product.tint} /></motion.div>
                          {product.label && <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.13em] text-[#6a4a72] backdrop-blur">{product.label}</span>}
                          <button type="button" onClick={() => setFavorites((current) => isFavorite ? current.filter((id) => id !== product.id) : [...current, product.id])} aria-label={isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"} className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-white/70 bg-white/80 text-[#6e5a70] transition hover:text-[#a65e66]"><Heart size={16} fill={isFavorite ? "currentColor" : "none"} /></button>
                        </div>
                        <div className="p-5">
                          <p className="text-[9px] font-semibold uppercase tracking-[.17em] text-[#9a8d82]">{product.category}</p>
                          <h4 className="mt-2 text-[17px] font-semibold tracking-[-.02em] text-[#2e2a2d]">{product.name}</h4>
                          <p className="mt-1 text-xs text-[#82777d]">{product.detail}</p>
                          <div className="mt-5 flex items-center justify-between border-t border-[#f3eadb] pt-4">
                            <span className="text-base font-semibold text-[#2e2a2d]">{money(product.price)}</span>
                            <motion.button whileTap={{ scale: .96 }} type="button" onClick={() => addToCart(product)} className="inline-flex h-10 items-center gap-2 rounded-full bg-[#3f2b57] px-4 text-xs font-semibold text-white transition hover:bg-[#5b4078]"><Plus size={14} /> Añadir</motion.button>
                          </div>
                        </div>
                      </motion.article>;
                    })}
                  </AnimatePresence>
                </motion.div>
                {filtered.length === 0 && <div className="rounded-3xl border border-dashed border-[#cfd8ce] py-16 text-center"><Search className="mx-auto text-[#9aaa9e]" size={27} /><p className="mt-3 font-semibold text-[#3f2b57]">No encontramos coincidencias</p><p className="mt-1 text-sm text-[#829087]">Prueba otro término o cambia la categoría.</p></div>}
                <p className="mt-5 text-[10px] leading-5 text-[#9a8d82]">Catálogo y precios de demostración. No constituyen una oferta comercial ni una recomendación médica.</p>
              </div>
            </div>
          </section>

          <section id="servicios" className="scroll-mt-24 px-4 pb-20 sm:px-7 lg:px-10 lg:pb-28">
            <div className="mx-auto max-w-[1380px]">
              <div className="mb-8 max-w-2xl"><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#e18340]">Más que una tienda</p><h2 className="mt-3 font-serif text-4xl tracking-[-.04em] text-[#2e2a2d] sm:text-5xl">Todo lo que necesitas, <em className="font-normal text-[#e18340]">en un mismo lugar.</em></h2></div>
              <div className="grid auto-rows-[220px] gap-4 md:grid-cols-2 lg:grid-cols-4">
                <motion.article whileHover={{ y: -4 }} className="relative flex flex-col justify-between overflow-hidden rounded-[1.6rem] bg-[#3f2b57] p-7 text-white md:col-span-2 md:row-span-2 md:min-h-[460px]">
                  <div className="absolute -right-16 -top-12 size-72 rounded-full border border-white/15" /><div className="absolute -right-2 top-2 size-48 rounded-full border border-white/10" />
                  <div className="relative"><span className="grid size-12 place-items-center rounded-2xl bg-white/10"><Truck size={23} /></span><p className="mt-8 text-[10px] font-semibold uppercase tracking-[.2em] text-[#f8e7bd]">A tu ritmo</p><h3 className="mt-3 max-w-sm font-serif text-4xl leading-[1.05] sm:text-5xl">Lo que necesitas, más cerca.</h3><p className="mt-4 max-w-sm text-sm leading-6 text-[#f8e7bd]">Consulta las opciones de entrega disponibles para tu zona antes de realizar tu compra.</p></div>
                  <a href="#catalogo" className="relative inline-flex items-center gap-3 text-xs font-semibold text-white">Explorar catálogo <ArrowUpRight size={16} /></a>
                </motion.article>
                <motion.article whileHover={{ y: -4 }} className="flex flex-col justify-between rounded-[1.6rem] border border-[#eadfce] bg-[#fff3e2] p-6">
                  <span className="grid size-11 place-items-center rounded-2xl bg-white text-[#8c6b2e]"><FileText size={21} /></span><div><h3 className="font-serif text-2xl text-[#2e2a2d]">Fórmula médica</h3><p className="mt-2 text-xs leading-5 text-[#78877e]">Selecciona tu documento para una futura gestión farmacéutica.</p></div>
                </motion.article>
                <motion.article whileHover={{ y: -4 }} className="flex flex-col justify-between rounded-[1.6rem] border border-[#eadfce] bg-white p-6">
                  <span className="grid size-11 place-items-center rounded-2xl bg-[#f8edcf] text-[#8c6b2e]"><HeartPulse size={21} /></span><div><h3 className="font-serif text-2xl text-[#2e2a2d]">Orientación cercana</h3><p className="mt-2 text-xs leading-5 text-[#78877e]">La información responsable también hace parte del cuidado.</p></div>
                </motion.article>
                <motion.article whileHover={{ y: -4 }} className="flex flex-col justify-between rounded-[1.6rem] border border-[#eadfce] bg-white p-6">
                  <span className="grid size-11 place-items-center rounded-2xl bg-[#f1e9dc] text-[#9b7044]"><Sun size={21} /></span><div><h3 className="font-serif text-2xl text-[#2e2a2d]">Dermocosmética</h3><p className="mt-2 text-xs leading-5 text-[#78877e]">Encuentra productos para acompañar tu rutina diaria.</p></div>
                </motion.article>
                <motion.article whileHover={{ y: -4 }} className="flex flex-col justify-between rounded-[1.6rem] border border-[#eadfce] bg-[#f8edcf] p-6">
                  <span className="grid size-11 place-items-center rounded-2xl bg-white text-[#8c6b2e]"><ShieldCheck size={21} /></span><div><h3 className="font-serif text-2xl text-[#2e2a2d]">Compra informada</h3><p className="mt-2 text-xs leading-5 text-[#78877e]">Consulta siempre las indicaciones y a profesionales de salud.</p></div>
                </motion.article>
              </div>

              <div className="mt-5 flex flex-col justify-between gap-5 rounded-[1.6rem] border border-[#eadfce] bg-white p-5 sm:flex-row sm:items-center sm:p-7">
                <div className="flex items-center gap-4"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#f8edcf] text-[#8c6b2e]"><UploadCloud size={22} /></span><div><p className="font-semibold text-[#2e2a2d]">¿Tienes una fórmula médica?</p><p className="mt-1 text-xs text-[#849188]">PDF, JPG o PNG · máximo 10 MB · selección local de demostración.</p>{fileName && <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#8c6b2e]"><Check size={14} /> {fileName}</p>}</div></div>
                <input ref={uploadRef} type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" onChange={handleFile} className="hidden" />
                <button type="button" onClick={() => uploadRef.current?.click()} className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-[#eadfce] px-5 text-xs font-semibold text-[#3f2b57] transition hover:border-[#e18340] hover:bg-[#fff8e9]"><UploadCloud size={16} /> Seleccionar fórmula</button>
              </div>
            </div>
          </section>

          <section id="ofertas" className="scroll-mt-24 bg-[#fff2dc] px-4 py-16 sm:px-7 lg:px-10">
            <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-7 md:flex-row md:items-center">
              <div className="max-w-2xl"><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#e18340]">Un momento para ti</p><h2 className="mt-3 font-serif text-4xl tracking-[-.04em] text-[#2e2a2d] sm:text-5xl">El bienestar está en los detalles.</h2><p className="mt-4 text-sm leading-6 text-[#6e626d]">Explora una selección de productos pensados para acompañar tus hábitos cotidianos.</p></div>
              <a href="#catalogo" className="inline-flex h-12 items-center gap-3 rounded-full bg-[#3f2b57] px-6 text-xs font-semibold text-white transition hover:bg-[#5b4078]">Ver selección <ArrowRight size={16} /></a>
            </div>
          </section>

          <motion.button type="button" onClick={() => setCartOpen(true)} whileTap={{ scale: .97 }} className="fixed bottom-5 right-5 z-40 inline-flex h-14 items-center gap-3 rounded-full border border-white/20 bg-[#2e2a2d] px-5 text-sm font-semibold text-white shadow-[0_16px_40px_-16px_rgba(23,58,54,.65)] transition hover:bg-[#4e3768]" aria-label={`Abrir bolsa, ${cartCount} artículos`}>
            <span className="relative"><ShoppingBag size={19} />{cartCount > 0 && <span className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full bg-[#d9e6d8] text-[10px] font-bold text-[#3f2b57]">{cartCount}</span>}</span><span>Tu bolsa</span>{cartCount > 0 && <span className="border-l border-white/20 pl-3 text-xs text-[#f8e7bd]">{money(total)}</span>}
          </motion.button>

          <AnimatePresence>
            {cartOpen && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .18 }} className="fixed inset-0 z-50 flex justify-end bg-[#142c28]/40 backdrop-blur-sm" role="presentation" onClick={() => setCartOpen(false)}>
              <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 330, damping: 34 }} role="dialog" aria-modal="true" aria-label="Tu bolsa de compra" onClick={(event: MouseEvent<HTMLElement>) => event.stopPropagation()} className="flex h-full w-full max-w-[430px] flex-col bg-[#fffdf8] shadow-2xl">
                <div className="flex items-center justify-between border-b border-[#eadfce] px-6 py-5"><div><p className="font-serif text-2xl text-[#2e2a2d]">Tu bolsa</p><p className="mt-1 text-[11px] text-[#82777d]">{cartCount} artículo(s)</p></div><button type="button" onClick={() => setCartOpen(false)} aria-label="Cerrar bolsa" className="grid size-10 place-items-center rounded-full border border-[#eadfce] text-[#557168]"><X size={18} /></button></div>
                <div className="flex-1 overflow-y-auto px-6 py-5">
                  {cartItems.length === 0 ? <div className="py-20 text-center"><ShoppingBag className="mx-auto text-[#b5a6ae]" size={32} /><p className="mt-4 font-semibold text-[#3f2b57]">Tu bolsa está vacía</p><p className="mt-1 text-xs text-[#82777d]">Añade productos para verlos aquí.</p></div> : <div className="space-y-4">{cartItems.map((product) => { const Icon = product.icon; return <div key={product.id} className="flex gap-4 border-b border-[#e6e9e2] pb-4"><span className={`grid size-14 shrink-0 place-items-center rounded-2xl ${product.tint}`}><Icon size={23} /></span><div className="min-w-0 flex-1"><p className="text-sm font-semibold text-[#2e2a2d]">{product.name}</p><p className="mt-1 text-xs text-[#82777d]">{money(product.price)}</p><div className="mt-3 flex items-center gap-3"><button type="button" onClick={() => changeQuantity(product.id, -1)} aria-label="Restar uno" className="grid size-7 place-items-center rounded-full border border-[#dce3da]"><Minus size={12} /></button><span className="text-xs font-semibold text-[#3f2b57]">{cart[product.id]}</span><button type="button" onClick={() => changeQuantity(product.id, 1)} aria-label="Sumar uno" className="grid size-7 place-items-center rounded-full border border-[#dce3da]"><Plus size={12} /></button></div></div><p className="text-sm font-semibold text-[#2e2a2d]">{money(product.price * cart[product.id])}</p></div>; })}</div>}
                </div>
                <div className="border-t border-[#eadfce] px-6 py-5"><div className="flex items-center justify-between"><span className="text-xs text-[#7e8d84]">Subtotal de demostración</span><span className="text-xl font-semibold text-[#2e2a2d]">{money(total)}</span></div><button type="button" disabled={cartItems.length === 0} onClick={() => toast.info("Los pedidos y pagos reales se habilitarán en una siguiente etapa.")} className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#3f2b57] text-xs font-semibold text-white transition hover:bg-[#5b4078] disabled:cursor-not-allowed disabled:opacity-40">Continuar <ArrowRight size={16} /></button><p className="mt-3 text-center text-[10px] leading-4 text-[#9a8d82]">No se procesa ningún pedido ni pago real.</p></div>
              </motion.aside>
            </motion.div>}
          </AnimatePresence>
        </div>
      </CortexShell>
    </MotionConfig>
  );
}
