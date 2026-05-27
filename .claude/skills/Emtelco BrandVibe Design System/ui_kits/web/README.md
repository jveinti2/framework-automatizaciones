# emtelco web UI kit

Marketing-website kit for **emtelco.com**-style surfaces, built from BrandVibe foundations.

**Open `index.html`** to see the full landing page.

## Components
- `Header.jsx` — sticky top nav with cyan-on-hover, EN/ES switch, primary CTA.
- `Hero.jsx` — navy hero with luminosity-blended agent photo, glass cards, color blobs, big-`e` watermark.
- `Services.jsx` — 4-up service cards (1 dark, 3 tinted), hover-lift.
- `Stats.jsx` — customer-logo strip on tint-blue background.
- `CtaBlock.jsx` — navy CTA block with embedded form.
- `Footer.jsx` — dark navy footer with EPM cobranding chip.

All components rely on tokens from `../../colors_and_type.css`. Components export to `window` (`EmHeader`, `EmHero`, …) so they can be composed in any page.

## Caveats
- Customer logos are **text placeholders**. Drop in real bug-marks before shipping.
- Photo is the generative reference from `/Fotos/` — replace with licensed shots.
- Font Awesome **Free** is loaded; production should switch to the Pro Kit URL.
