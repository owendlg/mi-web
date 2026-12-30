export { categorias } from "./categorias";
export const sugerencias=["Piel seca","Protección solar","Higiene de manos","Botiquín"] as const;
export const formatearPrecio=(valor:number)=>new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(valor);
