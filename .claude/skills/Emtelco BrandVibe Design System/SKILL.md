---
name: emtelco-design
description: Use this skill to generate well-branded interfaces and assets for emtelco (Colombian customer-experience / BPO company). Covers BrandVibe — emtelco's internal style system: colors, typography (Montserrat), motifs (heart mark, pill blobs, big-"e" watermark, glass cards over agent photography), tone of voice ("enamoramos personas y marcas"), and a web UI kit.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

## How to apply this skill (genérico, cualquier pantalla)

When the user asks you to redesign, restyle, or apply emtelco identity to **any** page/component/screen, follow this protocol — do not wait to be told the details:

**1. Classify the surface first.**
- _Marketing / institucional / landing / pitch / microsite_ → use `ui_kits/web/` patterns (hero, photo over navy, glass cards, BrandVibe motifs).
- _Producto / app interna / dashboard / back-office / portal_ → use `shadcn/globals.css` + `shadcn/components.css`. Keep shadcn structure intact.
- _Híbrido_ (cliente entra a ver su operación) → marketing-light arriba, shadcn abajo. Mostly shadcn.

**2. Act as a senior designer, not a retematizer.** Take real decisions on:
- **Hierarchy** — what shouts, what whispers. Promote what the user came here to do; demote chrome.
- **Composition** — fix weak layouts. Tighten/loosen spacing. Reorder. Remove filler.
- **Typography rhythm** — display (Montserrat) for h1/h2 and big numbers; body (GeistSans/Roboto) for everything else; eyebrows for section labels.
- **Color rhythm** — apply the anti-monotonía rules below.
- **Iconography** — replace generic 3D / pastel illustrations with placeholders + a code comment ("brand team to provide"); never invent illustrations.

**3. Color rhythm — apply on every screen.**
If a screen has >3 elements competing for attention (KPIs, icon chips, badges, big numbers, status pills), **do not paint them all navy**. Rotate through the category palette:
- `--cat-1` cyan — interactivity, "live"
- `--cat-2` mint — positive, growth, success
- `--cat-3` purple — premium, insight, AI
- `--cat-4` yellow — energy, attention (max 1 per screen)
- `--cat-5` royal — secondary brand
First slot can be navy as a brand anchor; the rest rotate. Each category has a meaning — don't randomize.

**4. Don't ask for permission to do these.** They're table stakes:
- Wordmark always lowercase: `emtelco`.
- No emoji in product chrome.
- Replace generic illustrations with commented placeholders.
- Apply color rhythm.
- Use `--ring` (cyan) as the focus/hover signal everywhere.

**4.b. Patrones específicos por tipo de pantalla.** Si reconoces alguno de estos, aplícalo de una:

- **Lista/grid de elementos similares** (lista de agentes, operaciones, proyectos, miembros, etc):
  - Asigna a cada item un color de categoría rotativo: `idx % 5` → `cat-1..5`. El avatar/icono del item usa fondo `--tint-{cat}` y color `--cat-{n}`. Sin esto, una lista de 8 items = 8 cuadrados grises = pared.
  - Las iniciales del avatar van en el color de la categoría, no en gris.
  - Chips/tags secundarios dentro del item NO van todos del mismo color: el chip principal puede ser `bg-muted text-foreground`, los chips de tecnología/categoría usan `--tint-cyan` o `--tint-purple` con texto del color correspondiente.

- **Dashboard de KPIs**: cada KPI un `cat-N` distinto. Iconos en `.cat-chip cat-{n}`. El primer KPI puede ser navy como ancla de marca.

- **Tabla de datos**: el status badge usa color semántico (mint=ok, cyan=info, yellow=warn, destructive=error). Las celdas de cantidad importantes (CSAT, NPS, ingresos) van en `font-display` peso 600.

- **Form / wizard**: pasos completados en `--cat-2` (mint), paso actual en `--primary`, pasos futuros en `--muted`. Nunca todos navy.

- **Detalle / ficha**: el header puede llevar un bloque tintado (`.surface-cyan` o `.surface-mint`) detrás del título para romper la monotonía blanca.

**Regla de bolsillo:** _antes de entregar, escanea la pantalla y cuenta los colores únicos visibles (sin contar texto body ni borders). Si hay <3, falta color rhythm. Si hay >5, hay caos. El sweet spot es 3–5._

**4.c. No vacíes los componentes al retematizar.** Aplicar color rhythm NUNCA significa quitarle peso visual a las cards. Errores comunes a evitar:
- Cards transparentes o sin fondo sólido (deben tener `bg-card`, no transparencia).
- Sombra removida — debe quedar la sombra de shadcn por defecto, o un `shadow-sm` mínimo. Las cards no flotan en aire sin elevación.
- Tipografía encogida — el título de una card debe ser ≥14px peso 600; subtitle ≥12px. Si reduces fuentes "para que quepa", estás fallando.
- Padding apretado — cards de producto van con `p-4` (16px) mínimo, `p-6` (24px) para cards principales. Nunca `p-2`.
- Iconos miniaturizados — chips de categoría en cards van mínimo 32×32px, no 16×16px.
- Bordes invisibles — si la card es blanca sobre blanco, debe tener `border border-border`. Si es tintada (surface), puede ir sin borde pero con sombra.

**Antes de entregar, mira si la card tiene presencia.** Si la puedes "atravesar con la mirada" o se ve como un wireframe stripped, retrocede: súbele padding, peso de fuente, opacidad de fondo y sombra. La identidad emtelco es _profesional con calidez_ — calidez requiere materia, no transparencia.

**5. Do ask the user when:**
- Copy needs to change meaning (not just style).
- A whole flow / IA needs restructuring (not just visuals).
- Real assets are needed and you can't placeholder them sensibly.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. Always link `colors_and_type.css` to inherit the token set, and use the components in `ui_kits/web/` as a starting point for marketing surfaces.

If working on production code, copy assets and read the rules in `README.md` to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design (marketing landing, pitch deck, app screen, brand asset?), confirm the audience and language (es/en), then act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Brand non-negotiables:
- Wordmark is **always lowercase**: `emtelco`.
- Spanish-first copy. Inclusive `nosotros` for the brand, informal `tú` for the reader.
- Primary blue `#001A7B`; cyan accent `#0BBBEF`; mint `#1DCD5D`.
- Photography is desaturated through `mix-blend-mode: luminosity` over a navy block.
- Heart mark is a **brand stamp**, not a love-emoji in body copy.
- No emoji in product chrome.

## Working with shadcn/ui projects

If the user's project uses **shadcn/ui** (Tailwind v4 + OKLCH tokens, the current standard), the rules are different — keep shadcn's visual architecture and only inject emtelco's identity through tokens.

**Do:**
- Replace the project's `globals.css` with `shadcn/globals.css` from this skill, OR copy only the `:root` and `.dark` blocks plus the `@theme inline` mapping into the existing one.
- Optionally include `shadcn/components.css` for the type hierarchy utilities (`.text-display`, `.text-h1`, `.text-eyebrow`, `.wordmark`, `.link-brand`, `.card-glass`).
- Import GeistSans + GeistMono (the shadcn defaults) for body/UI, and Montserrat for headings/display.
- Keep `--radius: 0.5rem` (shadcn default).
- In dark mode, `--primary` flips to cyan (navy disappears on a navy canvas).
- Use `--ring` (cyan) as the focus/hover signal across the app — it's emtelco's BrandVibe motion accent.

**Don't:**
- Don't change shadcn's component structure, radii, paddings, shadows, or proportions. The whole point is "shadcn, hablando emtelco."
- Don't replace GeistSans for body/UI. Montserrat is for display only (h1–h4, marketing hero, big stat numbers).
- Don't introduce new color tokens by overwriting shadcn's semantic ones. If you need mint or purple for a chart or status, add a new variable (`--success`, `--info`) — don't repurpose `--secondary` or `--muted`.
- Don't recolor `--destructive`. emtelco hasn't defined an error red; keep shadcn's default.
- Don't add custom shadows or border-radius overrides "to match BrandVibe" — BrandVibe is a marketing system, shadcn is a product system. Different surfaces.

## Color rhythm — anti-monotonía

**El pecado más común al aplicar emtelco es pintar todo de navy.** Navy es la base, no el protagonista de cada elemento. Para evitar pantallas planas y azuladas:

**Regla de oro:** _si una pantalla tiene >3 elementos pidiendo atención (KPIs, iconos, badges, números grandes), distribuye con la paleta de categorías — no uses navy para todos._

**Paleta de categorías (rotativa):**
- `--cat-1` cyan — interactividad, "live", lo que se mueve
- `--cat-2` mint — positivo, crecimiento, salud
- `--cat-3` purple — premium, insight, IA
- `--cat-4` yellow — energía, atención (úsalo poco — máx 1 por pantalla)
- `--cat-5` royal — secundario de marca

**Surface tints** (`--tint-cyan`, `--tint-mint`, `--tint-purple`, `--tint-yellow`, `--tint-royal`) — solo como fondo de bloques o chips. Nunca como color de texto.

**Cómo aplicar:**
- **Métric cards / KPI tiles:** asigna una categoría distinta a cada una. La primera puede ser navy (bandera de marca), las demás rotan cat-1..5.
- **Icon chips** (cuadritos con icono al lado de un título): usa `.cat-chip cat-1` etc — fondo tintado + icono del color de la categoría. Nunca todos iguales.
- **Charts:** usa `--chart-1..5` en orden; nunca pongas dos series del mismo color.
- **Status badges:** mint=activo/ok, cyan=info, purple=premium, yellow=atención, destructive=error. Navy NO es estado.
- **Section dividers:** un bloque tintado (`.surface-cyan`, `.surface-mint`) cada 2–3 secciones rompe la pared blanca sin perder seriedad.

**Don't:**
- No uses 5 KPIs todos en navy. Aburre y entierra la jerarquía.
- No uses tints como texto — son superficies, no contenido.
- No abuses del yellow — es atención, no decoración.
- No mezcles cat-1..5 sin lógica; cada categoría tiene un significado semántico (ver arriba).

The `shadcn/demo.html` file shows the result for buttons, forms, cards, dialogs, alerts, tabs, badges, switches, sliders, table, and the typography hierarchy — open it for reference before applying changes.
