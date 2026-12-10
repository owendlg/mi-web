# Instrucciones del Proyecto Web

## Stack y Estándares
- Framework: Next.js (App Router) + TypeScript + Tailwind CSS
- Diseño UI y Movimiento: Aplicar las skills en `.claude/skills/` (`emil-design-eng`, `impeccable`, `animate`, `choreograph`, `animation-performance`, `fix-layout-shift`, `pick-ui-library`).
- Rendimiento: Cero layout shifts (CLS = 0), animaciones aceleradas por GPU (`transform` y `opacity`), diseño responsive mobile-first.
- Idioma de la interfaz: Español.

## Flujo de Trabajo
1. Antes de elegir componentes o librerías UI, consultar `.claude/skills/pick-ui-library`.
2. Para transiciones, hover states y microinteracciones, seguir `.claude/skills/animate` y `.claude/skills/choreograph`.
3. Al finalizar cada vista, auditar rendimiento y pulido visual con `review-animations` y `fix-layout-shift`.
