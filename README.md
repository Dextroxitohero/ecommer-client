# NOVA ATELIER

Catálogo local de moda en español de México. Next.js renderiza el inicio, el listado y el detalle a partir de la API Express del proyecto hermano. Los precios llegan en centavos y la interfaz los presenta en MXN.

## Arranque en Windows

Usa Node.js 22 LTS y npm. Prepara PostgreSQL, las migraciones y el seed siguiendo el README de `../server`. Arranca la API y comprueba que `GET /health` responda 200. Desde el directorio del cliente ejecuta:

```powershell
npm ci
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm run dev
```

Abre http://localhost:3001. Para ejecutar la compilación de producción usa `npm run build` y `npm start`. Los scripts de arranque escuchan en loopback. La compilación funciona sin consultar la base de datos.

| Variable | Uso |
| --- | --- |
| API_BASE_URL | URL de Express para las lecturas del servidor Next.js. El ejemplo local apunta a http://127.0.0.1:5000/api/v1. |
| NEXT_PUBLIC_API_BASE_URL | URL de Express accesible desde el navegador para altas administrativas. El ejemplo usa http://localhost:5000/api/v1. Next la incorpora durante el build. |
| ENABLE_DEMO_ADMIN | Habilita el panel cuando vale exactamente `true`. El valor predeterminado es `false`. |

La especificación del cliente propone el puerto 3000 para Express. El servidor hermano y el archivo de ejemplo de este entorno usan 5000. Si cambias el puerto, ajusta ambas URLs. Configura CORS en Express con el origen exacto del frontend, incluido el hostname.

## Recorrido manual

1. Visita el inicio y abre una categoría. En el listado prueba búsqueda, disponibilidad, intervalos en pesos, orden y paginación. Copia la URL y ábrela en otra pestaña para recuperar la selección.
2. Abre un producto. Revisa el precio y stock al cambiar color y talla. Abre la foto con el teclado y cierra el diálogo con Escape. Prueba un slug inexistente y un filtro sin resultados.
3. Para revisar administración, activa `ENABLE_DEMO_ADMIN=true` en **ambos procesos locales** y reinícialos. Entra en `/admin/categories` o `/admin/brands`, da de alta un registro y confirma que aparezca en la tabla. Si está activo, estará disponible también en los filtros. Un slug duplicado conserva el formulario abierto.
4. Devuelve ambas banderas a `false` y reinicia los procesos al terminar. El panel de demo carece de autenticación y está destinado exclusivamente a loopback.

## Estructura y decisiones

- `src/app/(storefront)`: inicio, catálogo y detalle renderizados en servidor bajo demanda (`force-dynamic`, `fetch` con `no-store`). El build no consulta la API.
- `src/app/(storefront)/products/(catalog)`: el grupo de rutas contiene el listado con su `loading.tsx` y `error.tsx`. Así el detalle `products/[slug]` no hereda el `loading.tsx`. Si lo heredara, el streaming fijaría el código HTTP 200 antes de `notFound()`, y un slug inexistente dejaría de responder 404.
- El detalle obtiene el producto antes de cualquier límite de `Suspense`. Los productos relacionados se cargan después dentro de `Suspense`: si esa consulta falla, la sección se oculta y el detalle sigue visible. Un slug con formato inválido (400 de la API) también se presenta como 404.
- Los `error.tsx` usan `retry()` de Next 16 para volver a consultar el segmento sin recargar la página.
- `src/components/layout`: header y footer de la tienda. `src/features`: catálogo (filtros, tarjetas, skeleton), producto (galería, selector de variantes) y administración (tabla y diálogo de alta).
- `src/lib/api/server.ts` usa `fetch` desde el servidor con `API_BASE_URL`, un timeout de 10 s y errores normalizados (`CatalogError` con el estado HTTP). `src/lib/api/client.ts` usa Axios con `NEXT_PUBLIC_API_BASE_URL` y un timeout de 10 s sólo para las altas administrativas.
- El selector de variantes resuelve la selección por ID. Las combinaciones inexistentes quedan deshabilitadas. Los colores conocidos del seed muestran una muestra de color y los demás se muestran como texto.
- Los formularios admin validan en el cliente con las mismas reglas del contrato. Un 409 se asocia al campo slug y un 400 a los campos de `details`. Los valores se conservan cuando hay errores.

## Imágenes y procedencia

La portada y una lámina de ocho fotografías ilustrativas son imágenes sintéticas preparadas para esta demo. Se recortó una imagen por categoría y se derivaron seis versiones mediante Sharp con ajustes de luminosidad, saturación y orientación. Los 48 JPEG de 1200 × 1500 corresponden a las rutas de `../server/seeds/image-manifest.json`. El seed comparte estas fotografías entre productos de una categoría. La galería usa las rutas y los textos alternativos del producto; la selección de una variante sólo cambia los datos comerciales. Las categorías añadidas posteriormente disponen de un fondo neutro cuando carecen de fotografía.

Los componentes base proceden del registro oficial de shadcn/ui y los iconos de Lucide. Las capturas en `design-references` se usaron como referencia de composición y no como imágenes de producto. La publicación y la evaluación de materiales conforme a Project Dawn quedan pendientes de una revisión independiente.

## Verificación realizada (2026-11-30)

Comprobaciones manuales con Express y PostgreSQL locales (API en el puerto 5000, `next start` en el 3001, `ENABLE_DEMO_ADMIN=true` en ambos procesos sólo durante la revisión). No hay suites automatizadas.

- `npm run typecheck`, `npm run lint` y `npm run build` finalizaron sin errores. El build marca `/`, `/products`, `/products/[slug]` y `/admin/*` como dinámicos.
- Inicio: `lang="es-MX"`, un H1, `noindex, nofollow`, cuatro categorías enlazadas a `/products?category=…` y ocho productos recientes.
- Catálogo: 82 productos públicos, igual que `meta.total` de la API. La búsqueda «tenis» con calzado devolvió 5 resultados, igual que la API. El orden de calzado disponible entre $500 y $2,000 por precio ascendente coincidió con la respuesta REST (7 productos). Escribir «tenis» produjo una sola navegación gracias al debounce. Una página fuera de rango mostró el estado vacío; un rango mínimo mayor que el máximo mostró el aviso de filtros.
- Filtros en móvil (360 px): el Sheet mostró el conteo de filtros activos, cerró al aplicar, eliminó `page` y convirtió $500 MXN en `minPriceCents=50000`. El resultado (9 productos) coincidió con la API.
- Detalle: el HTML incluyó nombre, descripción, precio, título y meta description. En Tenis de correr Cumbre, Rojo/25 mostró $1,299.00 y agotado; Rojo/26 mostró 13 en existencia, igual que la API. La ampliación se abrió con Enter, recibió el foco y se cerró con Escape devolviendo el foco al botón.
- Códigos HTTP: slug inexistente 404, slug inválido 404, producto draft 404, producto archived 404 y ruta desconocida 404. Un producto agotado sigue visible con «Agotado».
- Errores: con la API detenida, el catálogo mostró el error recuperable y el detalle respondió con su propio error (no 404). El inicio se degradó con mensajes por sección. Al restablecer la API, «Reintentar» volvió a mostrar los 82 productos sin recargar la página.
- Administración: `noindex` en el panel. Un slug duplicado mostró el error en el campo slug con el diálogo abierto y los datos conservados. Un slug con mayúsculas y espacios se bloqueó en el cliente. Un slug editado a mano no se sobrescribió al cambiar el nombre. Se crearon la categoría inactiva «Revision QA 1796060172 X» y la marca «Hilo Ámbar QA» (slug sugerido `hilo-ambar-qa`). Ambas aparecieron en sus tablas tras el alta y la marca activa apareció en el filtro público. Vía HTTP también se creó la categoría activa «Revision QA 1796060172», que apareció en los filtros. Estos registros de prueba quedan en la base de desarrollo hasta volver a ejecutar el seed.
- CORS: la API respondió `Access-Control-Allow-Origin: http://localhost:3001` también para otros orígenes, de modo que el navegador sólo acepta el origen configurado.
- Responsive: inicio, catálogo, detalle y categorías admin a 360, 768, 1024 y 1440 px, sin desbordamiento horizontal y con un único H1 en cada vista. Se revisaron visualmente capturas del inicio y el detalle en móvil y del detalle en escritorio.
- Las 48 rutas del manifiesto existen en `public/assets/catalog/` como JPEG de 1200 × 1500.
- Las comprobaciones son manuales y no constituyen una auditoría integral de accesibilidad ni de contraste.

## Decisiones pendientes

- Puerto de Express: la especificación propone 3000 y el entorno local usa 5000. Hay que unificarlo en ambos repositorios o mantener la variante documentada.
- El nombre NOVA ATELIER y los tokens visuales son provisionales.
- Fuera de alcance y reservado para una evolución futura: SEO avanzado (sitemap, canonical, datos estructurados, Open Graph), revalidación/ISR, autenticación del panel y CRUD de productos.
- La revisión de materiales conforme a Project Dawn está pendiente antes de presentar o publicar la demo.
