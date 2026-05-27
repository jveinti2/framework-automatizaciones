# Emtelco BrandVibe — Design System

A design system reconstruction of **emtelco** (Colombian customer-experience / BPO company), based on the **BrandVibe** internal style guide Figma file shared by the user.

> _"enamoramos personas y marcas"_ — we make people and brands fall in love.

---

## What Emtelco does

Emtelco is a customer-experience and contact-center company headquartered in Colombia. It designs and operates omnichannel customer journeys (voice, chat, WhatsApp, email, social, in-app) for brands across LatAm — telecom, banking, retail, healthcare, utilities. They sell **consultoría** (consulting), **operación** (managed CX operations), **plataformas** tecnológicas, and **diseño de experiencias** digitales.

The brand voice mixes **enterprise reliability** with a **warm, human, emotional** thread: the tagline "enamoramos personas y marcas" (we make people and brands fall in love) frames every interaction as a relationship, not a transaction. Heart-shaped marks, soft pill/blob shapes, and warm photography of agents recur across the system.

## What BrandVibe is

**BrandVibe** is the internal expression-of-brand site for emtelco's design and marketing teams: an interactive style guide covering brand DNA, visual identity, audiovisual rules, and a digital UI library (`Interfaz` → buttons, inputs, dropdowns, toggles, dialogs, side menus, progress bars, etc).

Sitemap (left rail of BrandVibe):
- **¡Hola!** — welcome
- **Propósito** — purpose & mission
- **ADN** (Lo que nos define) — brand DNA, values
- **Identidad Visual** (Gráfica para comunicar) — Logotipo · Fundamentos visuales · Estilo gráfico · Composiciones · Audiovisual
- **Interfaz** (Guía consistente) — Fundamentos · Componentes (Buttons, Input, Checkbox, Radio button, Toggle, Dropdown, …)

## Sources

- **Figma file:** the BrandVibe `.fig` was attached to the project (mounted under `/BrandVibe/`). The user has the live file in their workspace.
- **Photographic assets:** the same `.fig` ships generative agent photography under `/Fotos/Gemini_Generated_Image_*/`. Treat these as reference / placeholder; ask the brand team for production-ready agent photos before shipping.
- **Cobranding:** emtelco operates inside **Grupo EPM** (Empresas Públicas de Medellín). The BrandVibe logo guide includes EPM cobranding rules — preserved here under [Brand → Cobranding](#cobranding).

---

## Index

| File / folder | What it is |
| --- | --- |
| `colors_and_type.css` | All color, type, spacing, radius, shadow tokens as CSS custom properties + semantic classes. **Import this from any artifact.** |
| `fonts/` | Self-hosted Montserrat. _Roboto and Font Awesome are loaded via CDN — see the file for details._ |
| `assets/logos/` | emtelco wordmarks (color, mono, with/without tagline) |
| `assets/illustrations/` | Heart marks, pill/blob shapes, mug branding, "Descubre" sample card |
| `assets/photos/` | Agent / team photography |
| `preview/` | Cards rendered in the **Design System tab** — colors, type, spacing, components |
| `ui_kits/web/` | High-fidelity web UI kit: marketing site + interface components (buttons, inputs, dropdowns, dialogs, tags, side menu) |
| `shadcn/` | **shadcn/ui theme** — `globals.css` (OKLCH tokens, light + dark), `components.css` (type hierarchy utilities), `demo.html` (preview of every major component themed). Drop into a Tailwind v4 + shadcn project; keeps shadcn's structure, only retokenizes color + display font. |
| `SKILL.md` | Agent-skill manifest — read first if invoked as a skill |

---

## Content fundamentals — voice & tone

Spanish-first (Colombian / neutral LatAm). Translations should preserve the **warm + professional** register; never colloquial-only, never sterile-corporate-only.

**Personality.** Warm, human, optimistic, confident. The brand sells _falling in love_ as a deliverable — copy leans into emotion (`enamoramos`, `creamos experiencias inolvidables`, `tu lugar seguro`) without ever sounding saccharine. There is always a real capability behind the warmth.

**Pronouns.** Inclusive **nosotros** ("creamos", "diseñamos", "acompañamos") for the brand; **tú** (informal) for the reader, never "usted". Speak with the user, not at them.

**Voice patterns the BrandVibe site uses:**
- Two-line headers: a small descriptor + a bold action phrase
  - _"Expresión visual de **nuestra identidad**"_
  - _"¡Prepárate para descubrir una nueva dimensión de diseño y expresión visual con BrandVibe de emtelco!"_
- Verb-led intros: _"Creando experiencias digitales"_, _"Creamos identidades visuales únicas y memorables"_
- Short noun phrases as section labels: _ADN_, _Identidad Visual_, _Interfaz_, _Audiovisual_, _Composiciones_
- Sub-labels in parens-or-italic explaining the noun: _ADN — Lo que nos define_, _Interfaz — Guía consistente_

**Casing.** Sentence case for everything except the wordmark (which is always lowercase: **emtelco**, never "Emtelco" inside copy — use "emtelco"). H1s and big display lines use bold weight, not all-caps. ALL-CAPS is reserved for tiny tag labels like `DESCUBRE` on cards.

**Numerals & lists.** Numbered steps in onboarding-style content use big numerals in brand blue with a short title and one supporting sentence (`1` ADN — Resuelve esa clave que da vida a la identidad de marca).

**Emoji.** Not used in product UI or marketing copy. Internal/playful surfaces only.

**Don't.**
- Don't capitalize the wordmark.
- Don't use the heart mark as a literal "love" emoji-replacement in body copy — it is a **brand element**, not punctuation.
- Don't write English-only sales copy on a Spanish surface; if the audience is bilingual, lead in Spanish and let English follow.
- Don't pad with filler ("In today's fast-moving world…"); cut to the value.

---

## Visual foundations

### Colors

**Primary brand blues.** A two-step deep-blue family that does almost all the work.

| Token | Hex | RGB | Usage |
| --- | --- | --- | --- |
| `--brand-navy` | `#001A7B` | rgb(0,26,123) | **Primary** — wordmark, headlines, primary buttons, large color blocks |
| `--brand-royal` | `#002FB7` | rgb(0,47,183) | Hover/active state on navy, progress fills, links on light surfaces |

**Secondary accents.**

| Token | Hex | Usage |
| --- | --- | --- |
| `--accent-cyan` | `#0BBBEF` | Hot accent — pills, callouts, chart highlights, hover/focus on dark surfaces |
| `--accent-cyan-soft` | `#33B1E7` | Softer cyan for backgrounds and progress steps |
| `--accent-mint` | `#1DCD5D` | Success, positive progress, "live" indicators |
| `--accent-purple` | `#A259FE` | Tertiary highlight (used in photo overlays w/ 60% opacity) |
| `--accent-yellow` | `#EAEB91` | Tinted button background, light callout |

**Mid + Neutrals.**

| Token | Hex | Usage |
| --- | --- | --- |
| `--mid-indigo` | `#717FC8` | Dividers on dark, glass-panel tints (`rgba(113,127,200,0.3)` over photos) |
| `--text-primary` | `#001A7B` | Headings on light backgrounds |
| `--text-body` | `#677489` | Body copy, secondary text — slate-blue, never pure gray |
| `--text-muted` | `#9C9C9C` | Captions, disabled, dividers |
| `--surface-1` | `#FFFFFF` | Default card |
| `--surface-2` | `#F5F7FA` | Subtle off-white app background |
| `--surface-tint-blue` | `#F0F3FF` | Branded section background |
| `--surface-tint-cyan` | `#EFF9FC` | Cyan-tinted card |
| `--surface-tint-cool` | `#F4FDFE` | Coolest near-white tint |
| `--border-subtle` | `rgba(156,156,156,0.4)` | Default 1px borders |

Imagery often runs through **`mix-blend-mode: luminosity`** over a navy block, then a vertical navy gradient is layered on top (30% → 0%) plus a multiply gradient (0% → 97%) — produces the signature "monochrome blue editorial" look.

### Typography

- **Display + UI:** **Montserrat** — 400 / 500 / 600 / 700 / 800. Used for everything customer-facing: headlines, body, buttons, labels.
- **System / dense UI:** **Roboto** — 400 / 500 / 700. Used in dashboard-style components (progress bars, dense data tables) inherited from a previous internal product.
- **Numerals only:** **Poppins** — used for big risk-indicator numerals in some product surfaces (`Moderado`, `Crítico`, etc).
- **Icons:** **Font Awesome 6 Pro** via Kit (paid). Throwaway artifacts use the **free** Font Awesome CDN as a substitute — flagged below.

Type ramp (default 16px base):

| Role | Family / weight / size |
| --- | --- |
| Display XL | Montserrat 800, 64 / 72 |
| Display L (page H1) | Montserrat 700, 48 / 56 |
| H1 / hero | Montserrat 700, 36 / 44 |
| H2 | Montserrat 700, 26 / 32 |
| H3 | Montserrat 600, 20 / 28 |
| Body L | Montserrat 400, 18 / 28 |
| Body | Montserrat 400, 16 / 24 |
| Body S / caption | Montserrat 500, 14 / 20 |
| Eyebrow / label | Montserrat 600, 12 / 16, tracked `+0.06em`, UPPERCASE |
| Button | Montserrat 600, 14 / 20 |

### Backgrounds & motifs

- **Pill / blob shapes.** Soft rounded "vesica" silhouettes in cyan, mint, and pale tints float over hero areas. Always rounded-end rectangles or ellipses; never sharp.
- **Heart mark.** A geometric heart (two overlapping circles + a triangle, all rounded) in brand cyan or navy. Used as a brand stamp, watermarked at low opacity, or as a dingbat between section breaks. **Never** used inline as a love-emoji.
- **Big background "e".** The lowercase `e` from the wordmark, blown up to 30–60% opacity in `--surface-tint-blue`, behind hero sections.
- **Photography.** Headset-wearing agents, mostly mid-30s, smiling, in casual professional dress. Often passed through `mix-blend-mode: luminosity` over a navy block to desaturate to brand-blue tones, with one or two color blobs reintroduced over the top.
- **Glass cards.** Over photo backgrounds, info cards use `background: rgba(113,127,200,0.3); backdrop-filter: blur(26px); border-radius: 10px;` — readable but subordinate to the imagery.
- **Gradient washes.** Linear navy 30% → transparent at the top of hero blocks (protects status bar / nav legibility); never on flat marketing copy.

### Spacing

8-px grid: `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96`. Hero blocks frame at 64–96 px vertical, cards at 24–32, components at 12–16. Tokens exposed as `--space-1` … `--space-9` in CSS.

### Corner radii

- Buttons: **8px** (`--radius-sm`)
- Cards: **10px** (`--radius-md`)
- Hero feature blocks: **12px** (`--radius-lg`)
- Pills / tags: **999px** (`--radius-pill`)
- Profile chips, avatars: **circle**

### Borders

- Default 1 px `rgba(156,156,156,0.4)` — light gray with 40% alpha so it sits softly on tinted backgrounds.
- Outlined buttons: **1.5 px solid `--brand-navy`** at the active state, 1 px at rest.
- Dividers inside menus: 0.836 px (sub-pixel) gray — looks like a thin hairline.

### Shadows

- **Card / dropdown:** `0px 9.546px 19.093px rgba(15,25,40,0.04)` — almost imperceptible, just enough to lift the card off a tinted background.
- **Toast / progress:** `0px 1px 8px 1px rgba(0,0,0,0.08)`.
- **Hero panel:** `2.054px 4.108px 14px rgba(0,0,0,0.16)` — slightly heavier for the main canvas.
- **Active button press:** `0px 3px 4px rgba(0,0,0,0.1)` — a small "pressed" lift.

### Hover, focus, press

- **Hover (filled buttons):** background shifts navy → royal (`#001A7B` → `#002FB7`), text stays white.
- **Hover (outlined buttons):** subtle tint backfill `--surface-tint-blue` (#F0F3FF), border darkens to navy.
- **Hover (text links / nav):** color shifts to `--accent-cyan` (#0BBBEF). This is the dominant hover signal in BrandVibe.
- **Focus:** 1.5px navy border + 4px cyan outline glow at 30% opacity. No removed outlines.
- **Press / active:** small drop-shadow lift + the "filled-tinted" ramp (`#D3D8FA` background w/ navy border) for outline buttons.
- **Disabled:** 40% opacity, no shadow, cursor not-allowed.

### Transparency, blur, layering

Glass cards over photography are the biggest use case (see Backgrounds). Smaller use:
- 30% opacity navy gradient atop hero photography (protect text)
- 60% opacity purple blob over photography (color injection)
- 26 px backdrop-blur on glass cards
- 4–8% black on shadows (never heavier than 16% on the heaviest hero card)

### Animation

The BrandVibe spec doesn't define motion, so use restrained defaults:
- 150 ms `cubic-bezier(.2,.8,.2,1)` for hover color/border transitions
- 200 ms ease-out for hover-lift transforms (max `translateY(-2px)`)
- 300 ms ease-in-out for menu open/close
- No bounces, no spring physics. The brand is grown-up.

---

## Iconography

- **Source of truth:** **Font Awesome 6 Pro** (Light + Solid styles). Used inline as `<i class="fa-light fa-user-check">` etc. The Pro Kit is paid — request the kit URL from the emtelco web team for production.
- **Substitute for prototypes:** the **free Font Awesome 6** CDN is loaded in `colors_and_type.css` so artifacts work offline-of-Pro. **Substituted icons may differ slightly in stroke/style from production.** ⚠️
- Common icon usage seen in the kit: `user-check`, `window`, `code-pull-request`, `bell`, `magnifying-glass`, `arrow-right`, `chevron-down`, `xmark`, `circle-check`, `triangle-exclamation`.
- **Never** use emoji in product chrome.
- **Custom marks** (heart, pill blob, big "e") are stored as SVG / PNG in `assets/illustrations/` — use those PNGs rather than redrawing.
- The wordmark `emtelco.svg` lives in `assets/logos/`.

---

## Cobranding

When emtelco appears next to a parent / partner brand (canonical example: **EPM**, the Medellín utility group): partner-logo on the **left**, emtelco on the **right**, separated by a **1mm minimum** vertical hairline in `--text-muted` (#9C9C9C). Min height of the rule = 1cm in print, ~16px digital. Reserve `1× width of the lowercase "e"` of clear space on either side of the rule.

---

## Caveats / known substitutions

- **Font Awesome Pro** (used in production) → **Free CDN** in this kit. Some icons (eg `fa-light` thin variants) won't match exactly. _Replace the Kit URL in `colors_and_type.css` before shipping._
- **Photography** in `assets/photos/` is generative reference, not licensed final imagery. Swap in real shots from emtelco's library before publishing.
- **Color exact-match.** Hex values were extracted from Figma RGB triples (`rgb(0,26,123)` → `#001A7B`). If the brand team has authoritative Pantone / Solid Coated chips, supersede.
- **No animation spec** in the source; defaults documented here are sensible-but-inferred.
