# Proyecto: Cortex Studio — Instrumento de Orquestación IA & Mapa Neuronal

## Filosofía Visual: Anti-Genérico (OBLIGATORIO)
Esta aplicación NO debe parecer un dashboard SaaS genérico generado por IA.
- **PROHIBIDO:** Degradados morados/azules clichés, brillos excesivos (`box-shadow` neón), tarjetas con bordes redondeados uniformes `rounded-2xl` por todas partes, texto de relleno ("Lorem ipsum", "Potencia tu flujo con IA") o layouts simétricos predecibles.
- **DIRECCIÓN DE ARTE:** Estética de **instrumento de ingeniería táctil / laboratorio osciloscopio** (inspirado en Teenage Engineering, Linear y Raycast).
  - Paleta base: Obsidiana mate (`#0A0A0B`), superficies elevadas con separación por líneas de 1px (`#141416` y `border-white/[0.08]`), acento funcional único en **Ámbar/Cobre eléctrico (`#F59E0B`)** para sinapsis activas y **Verde Fósforo (`#10B981`)** para modelos saludables.
  - Tipografía con carácter: Combina una sans geométrica limpia con fuente monoespaciada (`JetBrains Mono` / `Geist Mono`) para telemetría, latencias (`ms`), tokens y coordenadas neuronales, usando `tabular-nums` en todos los contadores.

## Uso Obligatorio de Skills (Leer antes de codificar)
Antes de generar componentes, Claude DEBE leer y aplicar las referencias internas de `.claude/skills/`:
1. **Arquitectura Visual y Tipografía:** Leer `.claude/skills/impeccable/reference/typeset.md`, `layout.md`, `colorize.md` y `bolder.md`.
2. **Ingeniería de Diseño y Microinteracciones:** Leer `.claude/skills/emil-design-eng/SKILL.md` y `.claude/skills/impeccable/reference/delight.md`.
3. **Coreografía, Gestos e Interrupciones:** Leer `.claude/skills/animate/SKILL.md`, `.claude/skills/choreograph/SKILL.md`, `.claude/skills/gestures/SKILL.md` e `.claude/skills/interrupt-ui/SKILL.md` (todas las animaciones deben ser interrumpibles, sin rebotes artificiales y usando curvas `cubic-bezier(0.22, 1, 0.36, 1)`).
4. **Feedback y Auditoría:** Usar `sonner` siguiendo `.claude/skills/ask-sonner/SKILL.md` para notificaciones de sinapsis/fallbacks. Al terminar cada módulo, auditar con `.claude/skills/fix-layout-shift/SKILL.md`, `.claude/skills/review-animations/SKILL.md` y `.claude/skills/impeccable/reference/polish.md`.

## Stack y Módulos
- **Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS, Lucide Icons, `sonner`, `@xyflow/react` (o lienzo SVG interactivo de alto rendimiento).
- **Idioma:** Español técnico natural y directo (sin frases robóticas).
- **Vistas:**
  1. `/cerebro`: Mapa neuronal interactivo donde cada modelo (Gemini, Groq, OpenAI), bloque de memoria y skill (Web Builder, Video Script/CapCut, Code Auditor) es una neurona arrastrable y conectable. Incluye inspector lateral táctil, búsqueda rápida tipo Command Palette (`Cmd/Ctrl + K`) y simulación de pulso sináptico en vivo.
  2. `/estudio`: Consola de ejecución conectada al cerebro activo con vista dividida: editor/preview de páginas web y secuenciador de escenas/guiones para video vertical.
  3. `/memoria`: Banco de conocimiento persistente (LocalStorage) por nodos temáticos que se sincronizan con el grafo neuronal.
  4. `/modelos`: Matriz de enrutamiento y cuotas (prioridad ante `429`, latencia en `ms`, medidor de tokens).
