import type { LucideIcon } from "lucide-react";
export type Producto = { id:number; nombre:string; detalle:string; categoria:string; precio:number; etiqueta?:string; icono:LucideIcon; tono:string; visual:string; palabrasClave:string[] };
