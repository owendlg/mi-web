# Arquitectura de FarmaNova

- `app/`: rutas y páginas de Next.js.
- `components/`: componentes visuales reutilizables.
- `datos/productos/`: un archivo independiente por categoría de productos y un índice agregador.
- `datos/categorias/`: definiciones de categorías separadas de los productos.
- `tipos/`: estructuras compartidas de TypeScript.
- `config/theme/`: identidad visual y tipografía.
- `public/`: imágenes, iconos y recursos estáticos.

## Reglas
1. Cada producto vive únicamente en el archivo de su categoría.
2. Los datos de categorías no se mezclan con los datos de productos.
3. Los componentes consumen datos; no duplican el catálogo.
4. Los precios y la disponibilidad actuales son ilustrativos.
5. El proyecto no utiliza carpetas de Skills ni instrucciones específicas para agentes.
