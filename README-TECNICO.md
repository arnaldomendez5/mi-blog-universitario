# SoyUnVirus — estructura técnica inicial

## Tecnologías
- HTML, CSS y JavaScript estáticos.
- Catálogo de artículos en `entradas/lista.json`.
- Publicación mediante GitHub Pages y dominio personalizado.

## Estructura principal
- `index.html`: portada.
- `css/main.css`: estilos de la portada y la página 404.
- `js/main.js`: catálogo progresivo, terminal, reloj y fondo animado.
- `entradas/`: artículos y catálogo JSON.
- `laboratorio.html`: laboratorio de IA.
- `ciberseguridad.html`: laboratorio de ciberseguridad.
- `404.html`: página de ruta inexistente.
- `robots.txt` y `sitemap.xml`: rastreo e indexación.

## Decisiones de esta primera etapa
- Se conserva el HTML estático de los artículos como alternativa si JavaScript no carga.
- El catálogo JSON actualiza la lista cuando está disponible.
- `galeria.html` se conserva por compatibilidad, pero declara como canónica la URL del laboratorio, porque ambos archivos eran idénticos.
- No se eliminó ningún artículo, imagen, integración ni archivo anterior.

## Próximas tareas
1. Corregir enlaces e imágenes locales que apuntan a recursos ausentes.
2. Unificar encabezado, navegación y pie de página entre secciones.
3. Revisar metadatos SEO de artículos y laboratorios.
4. Consolidar los estilos antiguos después de verificar sus usos.
5. Revisar privacidad, publicidad y dependencias externas.

## Publicación
Probar primero en una copia local y revisar los cambios con `git diff`. Luego publicar mediante un commit en el repositorio conectado a GitHub Pages.
