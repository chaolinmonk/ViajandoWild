# ViajandoWild — Sitio web

Sitio web profesional para **ViajandoWild**, experiencia de turismo privado y personalizado por África dirigida por el guía hispanohablante **Marcos Solis-Peralta**.

- **Stack:** Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4
- **Idioma:** español, con estructura preparada para añadir más idiomas
- **Objetivo:** convertir visitantes en clientes mediante WhatsApp (+56 9 3400 3592)

---

## 1. Cómo ejecutarlo

```bash
npm install        # instalar dependencias (ya ejecutado)
npm run dev        # desarrollo en http://localhost:3000
npm run build      # compilar para producción
npm run start      # servir la versión compilada en http://localhost:3000
```

Verificación automática del sitio (rutas, imágenes, WhatsApp, contenido prohibido):

```bash
python scripts/verify_site.py     # con `npm run start` en marcha
```

---

## 2. Cómo se edita el contenido (sin tocar código)

Todo el contenido vive en **archivos JSON editables** en la carpeta `data/`. Después de
cambiarlos, los cambios se reflejan solos (la página se regenera cada 60 segundos; en
desarrollo, al guardar el archivo).

| Archivo | Qué controla |
|---|---|
| `data/site.json` | Nombre de marca, WhatsApp, correo, copyright, redes sociales, nota de precio |
| `data/guide.json` | Biografía, fotos, idiomas, estilo y datos del guía |
| `data/gallery.json` | Todas las fotografías de la galería (título, lugar, categoría, etiquetas) |
| `data/packages/lo-mejor-de-sud-africa.json` | El viaje completo: 12 días, hoteles, incluye/no incluye, ruta |

Reglas de oro al editar:

1. **No inventar datos.** Si algo no está confirmado, se marca con `_pendiente_de_confirmacion`
   en el JSON y en la web aparece como «por confirmar».
2. **No publicar precios, nombres de clientes, número de pasajeros, depósitos ni condiciones de**
   pago.** El campo `priceStatus` de `site.json` debe mantenerse en `on_request`.
3. Cada imagen referenciada en los JSON debe existir físicamente en `public/images/`.
   `python scripts/place_images.py` verifica esto y avisa de rutas rotas.

---

## 3. Estructura de imágenes

```
public/images/
├── hero/        portadas (inicio, viajes, Open Graph)
├── guia/        fotografías del guía
├── viajes/      imagen principal del paquete
├── dias/        foto principal y galería de cada uno de los 12 días
├── hoteles/     los 6 alojamientos del recorrido
└── gallery/     galería pública (filtros y buscador)
```

Las fotos se colocan con `scripts/place_images.py`, que contiene un **mapa explícito**
(origen → destino). Si añades fotos nuevas:

1. Copia el archivo a la carpeta correspondiente de `public/images/`.
2. Referéncialo en el JSON (`src`, `image`, `heroImage`…).
3. Escribe un `alt` descriptivo en español.
4. Ejecuta `python scripts/place_images.py` para comprobar que no queda ninguna ruta rota.

---

## 4. Pendientes de confirmación por el administrador

Estos datos están **marcados en los JSON** y deben confirmarse antes de dar por cerrado el sitio:

1. **Hoteles de Kruger (días 7 y 8):** el detalle diario dice «Kruger Park Hotel» y el listado
   general «Protea Hotel by Marriott Kruger Gate». → campo `pending: true` en `hotels`.
2. **Hotel de Johannesburgo (días 10 y 11):** «Balalaika o equivalente» vs.
   «Protea Hotel by Marriott Johannesburg Balalaika Sandton».
3. **Parada intermedia del día 10:** el documento no especifica su nombre.
4. **Marca y logotipo:** actualmente se usa un monograma tipográfico «VW».
5. **Precio público:** oculto hasta que el administrador lo confirma (`priceStatus`).
6. **Fechas de futuras salidas:** el paquete publicado corresponde al 10–21 de abril de 2027.
7. **Redes sociales:** vacías a propósito; no se publican enlaces no verificados.
8. **Fotografías definitivas:** las imágenes actuales proceden del sitio anterior y de la
   cotización en Excel; muchas tienen resolución limitada (mayoría 680×480). Se recomienda
   sustituirlas por fotos propias en alta resolución.
9. **Crawler polepoleman.com:** queda pendiente para el futuro (`scripts/crawl_polepole.py`
   está preparado); al ejecutarlo, actualizar `scripts/place_images.py` y `data/gallery.json`.

---

## 5. Créditos y fuentes de datos

- **Itinerario, hoteles, comidas, incluye/no incluye:** archivo
  `Marilyn cotizacion sin cataratas no Durban.xlsx` (cotización privada). De él **no**
  publican precios, nombres de clientes, número de pasajeros ni condiciones de pago.
- **Biografía del guía:** redacción propia a partir de información del sitio anterior.
- **Fotografías:** sitio anterior e imágenes incrustadas en la cotización.
  Pendiente de gestionar los derechos/autoría definitivos con el administrador.
- **Mapa ilustrativo:** fronteras de `johan/world.geo.json` (derivative de Natural Earth,
  dominio público), proyectadas con `scripts/gen_map.py`. Es un mapa ilustrativo: muestra
  ubicaciones reales, no distancias ni tiempos.

---

## 6. SEO y accesibilidad implementados

- `title`, `description`, `canonical` y Open Graph por página (incluidos los 12 días).
- `src/app/sitemap.xml` (todas las rutas, incluidos los días) y `robots.txt`.
- Página `404` personalizada (`src/app/not-found.tsx`).
- JSON-LD `TravelAgency` en el layout.
- Textos alternativos (`alt`) descriptivos en todas las imágenes, carga diferida (*lazy*)
  y prioridad solo en portadas.
- Navegación por teclado, «saltar al contenido», foco visible y respeto de
  `prefers-reduced-motion`.
- Sin botones decorativos: todo enlace y botón lleva a una acción real.

---

## 7. Estructura del código

```
src/
├── app/
│   ├── page.tsx                     Inicio
│   ├── viajes/                      Listado, detalle del paquete, itinerario, día a día
│   ├── sobre-el-guia/               Perfil del guía
│   ├── galeria/                     Galería con buscador y filtros
│   ├── contacto/                    Contacto y cotización
│   ├── itinerario/                  Redirige al itinerario del paquete principal
│   ├── not-found.tsx                404
│   ├── sitemap.ts / robots.ts       SEO técnico
│   └── layout.tsx                   Cabecera, pie, WhatsApp flotante, datos estructurados
├── components/                      UI reutilizable (Header, Footer, Lightbox, RouteMap…)
└── lib/                             Lectura de contenido, WhatsApp, proyección del mapa
data/                                Todo el contenido editable (JSON)
scripts/                             Utilidades: mapa, colocación de fotos, verificación
```

### Créditos de imágenes

Las fotos del `_scrape/imgs/` provienen del sitio anterior y están archivadas.
Las fotos del `_excel_img/` vienen de la cotización en Excel.
Se recomienda sustituir todas por fotografías propias de alta resolución.