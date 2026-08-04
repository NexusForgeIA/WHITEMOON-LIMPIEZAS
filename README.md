# WHITEMOON-LIMPIEZAS — demo de limpieza

Landing de captación de una sola página para empresas de limpieza de
**alfombras, sofás y colchones**, con el agente IA de WhiteMoon.
Marca: **WhiteMoon** (la propia agencia).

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

## Imágenes

Las 35 fotos son de stock con licencia libre: **26 de Unsplash** (hero, marquee
y decoraciones) y **9 de Pexels** (las tres cards de "Nuestro trabajo"). En el
HTML hay un comentario `<!-- [IMG_XXX] -->` justo antes de cada `<img>` para
localizar cada hueco.

| Token | Origen | Parámetros |
|---|---|---|
| `[IMG_HERO]` | Unsplash · aspirando tapicería | `w=1040` → 1040×693 |
| `[IMG_MARQUEE_1..21]` | Unsplash · A→L en bucle | `w=840&h=540&fit=crop` |
| `[IMG_DECO_1..4]` | Unsplash · botes, sprays y paños | `w=440&h=440&fit=crop` |
| `[IMG_P1_A/B/C]` | Pexels · alfombras | `w=940&h=460` · `940×676` · `1420×1160` |
| `[IMG_P2_A/B/C]` | Pexels · sofás | idem |
| `[IMG_P3_A/B/C]` | Pexels · colchones | idem |

Los tamaños de las cards son el doble del hueco real en escritorio
(`case__a` 472×230, `case__b` 472×338, `case__c` 708×580), así que se ven
nítidas en pantallas retina sin descargar de más. Todas con `object-fit: cover`.

Todas con `width`/`height` **reales** declarados (evita saltos de layout) y
`loading="lazy"` salvo el hero. Los `alt` describen lo que la foto muestra de
verdad, no el hueco que ocupa.

**Son fotos de stock genéricas de limpieza, no trabajos de una empresa
concreta.** Al personalizar para un cliente real hay que sustituirlas por sus
propias fotos — sobre todo las tres cards de "Nuestro trabajo", cuyas imágenes
no son pares reales de antes y después. Está declarado en el bloque *Hueco
reservado* de la web y en `llms.txt`.

### Barra de navegación fija

El `<nav>` va **fuera** del `<header class="hero">` a propósito: `position: sticky`
solo pega dentro de su contenedor, así que dentro del hero dejaría de estarlo al
pasar de largo.

- `position: sticky; top: 0; z-index: 100` — por encima del contenido (que se
  mueve entre 2 y 20) y muy por debajo del chat (2147483000), que la sigue tapando.
- Transparente sobre el hero; pasados **40 px** de scroll gana la clase
  `.scrolled`: fondo `rgba(8,8,13,.85)`, `backdrop-filter: blur(10px)` y borde
  inferior con `--border`. Transición 0.2 s, anulada con `prefers-reduced-motion`.
- `site.js` publica la **altura real** de la barra en `--nav-h`
  (con `ResizeObserver` y tras cargar la fuente). El CSS la usa para el hueco
  superior del hero y para el `scroll-margin-top` de las secciones con ancla,
  de forma que ningún destino queda tapado por la barra.
- La clase `.scrolled` se calcula desde el despachador de scroll que ya existía
  (un solo listener pasivo agrupado en `requestAnimationFrame`).
- Alturas: 50 px hasta 599 · 62 px a 600 · 77 px a 768 · 81 px a 900 · 85 px
  desde 1024. En móvil los 4 enlaces se quedan en una fila y, si no caben, esa
  fila se desplaza en horizontal: la barra nunca pasa de 64 px ni desborda.

### Logo de WhiteMoon en el navbar

Crédito de portfolio a la izquierda de la barra: emblema (`<picture>` con WebP
principal y PNG de fallback) más el wordmark "WhiteMoon" como texto en Kanit
600 `#D7E2EA`. El conjunto enlaza a `#top`, que vuelve al inicio de la propia
web. **No** se usa `/`: en GitHub Pages la raíz sale del subdirectorio del repo.

Los ficheros originales traían el emblema en la esquina superior de un lienzo
de 203×260 con el resto transparente, así que a `height: 44px` la marca se
habría visto de ~20 px y descentrada. Están recortados a su contenido real
(**119×124**, con 2 px de margen), así que la altura CSS es la altura visible.

Alturas: 36 px móvil · 40 px desde 600 · 44 px desde 640 · 48 px desde 900 ·
52 px desde 1024. El wordmark aparece **a partir de 900 px**: por debajo, los
cuatro enlaces no dejan sitio. El emblema se queda siempre y su `alt` sigue
diciendo "WhiteMoon", así que el crédito no se pierde. El wordmark visible va
`aria-hidden` para que un lector de pantalla no diga "WhiteMoon" dos veces.

En móvil (<600 px) los cuatro enlaces bajan a una segunda fila repartidos a lo
ancho, y en pantallas de ~320 px envuelven a dos filas.

### Decoraciones de "Sobre nosotros"

El diseño original pedía recortes 3D con fondo transparente. Con fotos
rectangulares de stock chocaban con el titular y rompían la paleta, así que se
recortan en círculo, se desaturan y bajan a `opacity: .38` hasta que leen como
textura de fondo (`.about__deco` en el CSS). Para quitarlas del todo, borra los
cuatro bloques `.about__deco` del HTML.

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
   RLS — `origen='demo-limpiezas'`, `sector='limpieza'`, `empresa='WhiteMoon'`.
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

1. **Marca** — buscar y reemplazar `WhiteMoon` en `index.html`, `llms.txt` y la
   constante `EMPRESA` de `assets/js/lead.js`, y sustituir los dos ficheros
   `assets/img/whitemoon-logo.*` por el logo del cliente.
2. **Colores** — bloque `:root` de `assets/css/styles.css` y el degradado
   `.hero-heading`.
3. **Contacto y mapa** — la sección `#contacto` lleva los datos **reales de
   WhiteMoon** (643 199 580, `comercial@whitemoon.es`, Majadahonda) para que los
   enlaces se puedan probar. Hay que sustituir el `tel:`, el `mailto:`, el
   `wa.me/` y las coordenadas del `<iframe>` del mapa por los del cliente.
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
