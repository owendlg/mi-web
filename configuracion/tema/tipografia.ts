/** Sistema tipográfico institucional de FarMaDon. */
export const tipografia = {
  familias: {
    texto: 'var(--fuente-texto), Inter, Arial, sans-serif',
    titulos: 'var(--fuente-titulos), "Plus Jakarta Sans", sans-serif',
  },
  pesos: { texto: [400, 500], titulos: [600, 700] },
  numeros: { variante: "tabular-nums" },
  escala: {
    portada: "clamp(2.5rem, 5vw, 4.5rem)",
    tituloPagina: "clamp(1.75rem, 3vw, 2.5rem)",
    tituloSeccion: "clamp(1.35rem, 2.5vw, 2rem)",
    texto: "1rem",
    pequeno: "0.875rem",
    metadato: "0.6875rem",
  },
} as const;
