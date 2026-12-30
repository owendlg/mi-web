import { categoriaBotiquin } from "./botiquin";
import { categoriaCuidadoDiario } from "./cuidado-diario";
import { categoriaDermocosmetica } from "./dermocosmetica";
import { categoriaVitaminas } from "./vitaminas";
export const categorias=["Todos",categoriaCuidadoDiario.nombre,categoriaDermocosmetica.nombre,categoriaVitaminas.nombre,categoriaBotiquin.nombre] as const;
