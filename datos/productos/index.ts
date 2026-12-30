import { productosBotiquin } from "./botiquin";
import { productosCuidadoDiario } from "./cuidado-diario";
import { productosDermocosmetica } from "./dermocosmetica";
import { productosVitaminas } from "./vitaminas";
export const productos=[...productosCuidadoDiario,...productosDermocosmetica,...productosVitaminas,...productosBotiquin];
