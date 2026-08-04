# WHITEMOON-LIMPIEZAS — demo "Nítido"

Landing de captación de una sola página para empresas de limpieza de
**alfombras, sofás y colchones**, con el agente IA de WhiteMoon.
Marca placeholder: **Nítido Limpieza**.

**En vivo:** https://nexusforgeia.github.io/WHITEMOON-LIMPIEZAS/

HTML5 + CSS plano + JS vanilla. Sin React, Vite, Framer ni Tailwind.
Sin paso de build: GitHub Pages sirve el repo tal cual.

---

## Regla de oro: honestidad

Esta demo **no inventa datos**. No hay años de experiencia, reseñas,
testimonios, clientes reales ni cifras de resultados. Los tres casos de
"Nuestro trabajo" son **ejemplos ilustrativos**, no clientes.

El bloque de contacto incluye un hueco marcado como *Hueco reservado* para
las reseñas, la dirección y los datos fiscales que aportará la empresa real.

---

## Estructura

```
index.html              landing completa
assets/css/styles.css   sistema de diseño
assets/js/site.js       reveal · magnet · marquee · chars · cards apiladas
assets/js/lead.js       envío de leads — ÚNICO sitio con config de Supabase
assets/js/agente.js     agente IA "Nita"
assets/img/             35 placeholders + og:image PNG
robots.txt  sitemap.xml  llms.txt  .nojekyll
```

Orden de secciones: **Hero · Marquee · Sobre nosotros · Servicios · Proyectos**,
más un bloque **FAQ + Contacto** al final (ver nota abajo).

---

## Imágenes: sustituir los placeholders

Los 35 ficheros de `assets/img/` corresponden uno a uno a los tokens `[IMG_*]`
del brief. Cada SVG lleva su token rotulado encima, y en el HTML hay un
comentario `<!-- [IMG_XXX] -->` justo antes de cada `<img>`.

| Token | Fichero | Tamaño declarado |
|---|---|---|
| `[IMG_HERO]` | `img-hero.svg` | 1040×1300 |
| `[IMG_MARQUEE_1..21]` | `marquee-01.svg` … `marquee-21.svg` | 420×270 (render) |
| `[IMG_DECO_1..4]` | `deco-1.svg` … `deco-4.svg` | 440×440 |
| `[IMG_P1_A/B/C]` | `p1-a.svg` `p1-b.svg` `p1-c.svg` | 800×460 · 800×620 · 1000×1180 |
| `[IMG_P2_*]`, `[IMG_P3_*]` | `p2-*.svg`, `p3-*.svg` | idem |

Al sustituirlas, mantén `width`/`height` declarados (evita saltos de layout) y
`loading="lazy"` en todo lo que no sea el hero.

---

## Efectos (todos vanilla, en `site.js`)

| Efecto | Implementación |
|---|---|
| **Reveal** | `IntersectionObserver` once, `rootMargin: 50px` → clase `.in`. Transición CSS de `opacity` + `transform`, `cubic-bezier(.25,.1,.25,1)`, 0.7 s. Offsets y delays por elemento vía `--rx` `--ry` `--rdelay` `--rdur`. |
| **Magnet** | `mousemove`; si el cursor entra en el rect + 150 px, `translate3d(dx/3, dy/3, 0)`. Transición 0.3 s ease-out al entrar y 0.6 s ease-in-out al salir. |
| **Marquee** | `scroll` passive. `offset = (scrollY − sectionTop + innerHeight) × 0.3`; fila 1 `translateX(offset−200)`, fila 2 `translateX(−(offset−200))`. Tiles triplicados por JS. |
| **Chars** | Cada carácter en un `<span>`; progreso de sección equivalente a `start 0.8 → end 0.2`; opacidad de 0.2 a 1 en orden. El párrafo completo queda en `aria-label` para que el lector de pantalla no lo lea letra a letra. |
| **Cards apiladas** | `position: sticky` (`top` 96 px / md 128 px, más `i × 28px`) dentro de contenedores de `85vh`. La escala baja 0.03 por cada card posterior que llega a su sitio → final `1−(total−1−i)×0.03`. |

Un único listener de `scroll` agrupado en `requestAnimationFrame` reparte
marquee, chars y cards. Con `prefers-reduced-motion` no se registra ningún
listener y todo se muestra en su estado final.

---

## Agente IA "Nita"

Flujo guiado, máximo 3 frases por respuesta y una pregunta cada vez:

```
servicio → detalle (piezas/tamaño) → suciedad → zona → nombre → teléfono → cierre
```

Solo el nombre y el teléfono son obligatorios; el resto tiene opción de saltar,
así que la falta de un dato nunca bloquea la conversación.

Al completarse, `lead.js` hace **dos cosas en paralelo**:

1. `INSERT` en `leads_web` (Supabase) con la clave **publicable**, protegida por
   RLS — `origen='demo-limpiezas'`, `sector='limpieza'`, `empresa='Nítido Limpieza'`.
2. `POST` a la Edge Function `limpiezas-notify` con
   `{ empresa, nombre, telefono, servicio, zona, mensaje, origen }`, que avisa
   por Telegram.

### Seguridad

En el repo **solo** vive la clave publicable de Supabase (`sb_publishable_…`),
pensada para el navegador. El token del bot de Telegram y cualquier otro
secreto viven como *secrets* de la Edge Function, nunca en el JS.

---

## SEO / GEO

- `title` 29 c y `meta description` 158 c.
- Open Graph y Twitter sincronizados; `og:image` en **PNG** 1200×630.
- JSON-LD en un único `@graph`: `LocalBusiness`, `Service`, `FAQPage` y
  `BreadcrumbList`. Sin `FAQPage` duplicados.
- Las respuestas del `FAQPage` son texto plano, sin etiquetas inline, y
  **coinciden palabra por palabra** con el DOM visible.
- `llms.txt` con un único `#` inicial y enlaces en Markdown.
- `robots.txt` permite GPTBot, ClaudeBot, PerplexityBot y Google-Extended.
- `.nojekyll` para que GitHub Pages sirva el repo tal cual.

### Nota sobre el bloque FAQ

El orden de secciones del brief no incluía FAQ, pero `FAQPage` exige que las
respuestas sean **visibles** en la página: si no, Google lo trata como
contenido oculto y lo ignora. Por eso el FAQ va después de Proyectos, y de
paso da destino al enlace "Contacto" del navbar. Si se quita la sección, hay
que quitar también el nodo `FAQPage` del JSON-LD.

---

## Personalizar para un cliente real

1. **Marca** — buscar y reemplazar `Nítido` en `index.html`, `llms.txt` y la
   constante `EMPRESA` de `assets/js/lead.js`.
2. **Colores** — bloque `:root` de `assets/css/styles.css` y el degradado
   `.hero-heading`.
3. **Teléfono y WhatsApp** — placeholders `600 000 000` / `wa.me/34600000000`,
   marcados con un comentario `<!-- PLACEHOLDER -->`.
4. **Dominio** — sustituir `https://nexusforgeia.github.io/WHITEMOON-LIMPIEZAS/`
   en canonical, og:url, JSON-LD, `sitemap.xml`, `robots.txt` y `llms.txt`.
5. **Zonas** — `areaServed` del JSON-LD, el FAQ, `llms.txt` y la constante
   `ZONAS` de `assets/js/agente.js`.
6. **Afirmaciones de servicio** — repasar el copy (recogida gratis, productos
   ecológicos, resultados garantizados) y confirmar que la empresa real las
   cumple antes de publicar.

---

## Accesibilidad

- Enlace *saltar al contenido*, `:focus-visible` visible en toda la web.
- Las copias de los tiles del marquee van con `aria-hidden` y `alt=""`.
- Las imágenes decorativas de "Sobre nosotros" son `aria-hidden`.
- FAQ sobre `<details>` nativo: legible aunque el JS no cargue.
- `prefers-reduced-motion` respetado en la web y en el agente.
- Responsive real en 600, 640, 768, 900 y 1024. En móvil las cards dejan de
  ser sticky y se apilan en flujo normal.

---

Demo de [WhiteMoon Agencia IA](https://whitemoon.es/).
