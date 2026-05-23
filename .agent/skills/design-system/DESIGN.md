---
name: Midnight Gilded Minimalist
colors:
  surface: "#0c112b"
  surface-dim: "#0c112b"
  surface-bright: "#333753"
  surface-container-lowest: "#070c26"
  surface-container-low: "#151a34"
  surface-container: "#191e38"
  surface-container-high: "#232843"
  surface-container-highest: "#2e334f"
  on-surface: "#dee0ff"
  on-surface-variant: "#c6c5d0"
  inverse-surface: "#dee0ff"
  inverse-on-surface: "#2a2f4a"
  outline: "#90909a"
  outline-variant: "#46464f"
  surface-tint: "#bbc3fd"
  primary: "#bbc3fd"
  on-primary: "#242c5d"
  primary-container: "#111a4a"
  on-primary-container: "#7b83b9"
  inverse-primary: "#535b8e"
  secondary: "#e9c349"
  on-secondary: "#3c2f00"
  secondary-container: "#af8d11"
  on-secondary-container: "#342800"
  tertiary: "#bac3ff"
  on-tertiary: "#212b64"
  tertiary-container: "#0c1852"
  on-tertiary-container: "#7882c1"
  error: "#ffb4ab"
  on-error: "#690005"
  error-container: "#93000a"
  on-error-container: "#ffdad6"
  primary-fixed: "#dee0ff"
  primary-fixed-dim: "#bbc3fd"
  on-primary-fixed: "#0d1647"
  on-primary-fixed-variant: "#3b4375"
  secondary-fixed: "#ffe088"
  secondary-fixed-dim: "#e9c349"
  on-secondary-fixed: "#241a00"
  on-secondary-fixed-variant: "#574500"
  tertiary-fixed: "#dee0ff"
  tertiary-fixed-dim: "#bac3ff"
  on-tertiary-fixed: "#08144f"
  on-tertiary-fixed-variant: "#38427c"
  background: "#0c112b"
  on-background: "#dee0ff"
  surface-variant: "#2e334f"
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: "700"
    lineHeight: 72px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: "700"
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: "600"
    lineHeight: 40px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: "600"
    lineHeight: 32px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: "400"
    lineHeight: 28px
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 24px
  label-caps:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: "700"
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
---

## Brand & Style

This design system targets a high-end demographic seeking exclusivity, heritage, and modern sophistication. The brand personality is authoritative yet welcoming, utilizing a "Modern Luxury" aesthetic that balances classical editorial influences with contemporary digital precision.

The visual language is rooted in **Minimalism** with a **Glassmorphic** twist. It avoids the harshness of pure black-and-white high contrast by utilizing a rich, deep palette. The emotional response should be one of "quiet wealth"—where quality is signaled through generous whitespace, razor-sharp typography, and subtle metallic accents. Depth is created through layered translucency rather than heavy shadows, ensuring the interface feels atmospheric and immersive.

## Colors

The palette is centered on a deep, expansive **Midnight Blue (#111a4a)**. This color serves as the foundation for the interface, replacing standard blacks to provide a more sophisticated, "ink-like" depth.

- **Primary & Surface:** #111a4a is the anchor. It is used for primary UI containers, section backgrounds, and as the base for subtle radial gradients.
- **Accents:** A refined **Gold (#d4af37)** is used sparingly for high-intent actions, decorative flourishes, and key branding moments.
- **Surface Tiers:** #1a255e is used for elevated components (cards, hover states) to create a "glow-from-within" effect against the darker background.
- **Background:** #0a0f29 serves as the absolute base layer, ensuring that primary surfaces appear to float slightly above it.

### Runtime Color Tokens

Use CSS custom properties for shared runtime color states instead of hardcoded hex values.

- `--color-secondary`: `233 195 73`
- `--color-secondary-container`: `175 141 17`
- `--color-background`: `17 20 21`
- `--color-on-secondary`: `17 20 21`

Tailwind aliases map to these tokens for UI reuse:

- `bg-secondary`
- `bg-secondary-container`
- `bg-background`
- `text-background`
- `text-on-secondary`

Use these tokens for shared card states, hover states, and inverse text. Keep raw hex for one-off art direction only.

## Typography

The typography strategy employs a "Serif Display, Sans Utility" model.

**Playfair Display** is reserved for headlines and hero statements. It communicates elegance and editorial authority. For large display sizes, use tight letter-spacing to emphasize the high-contrast strokes of the letterforms.

**Manrope** is used for all functional text, body copy, and UI labels. Its geometric yet humanist qualities provide a clean, modern counterpoint to the traditional serif.

**Hierarchy Rules:**

- Use `label-caps` for small navigational elements or category tags to maintain a structured, "architectural" feel.
- Ensure a minimum contrast ratio of 7:1 for all body text against the midnight blue backgrounds.

## Layout & Spacing

The design system utilizes a **Fixed Grid** approach for desktop to maintain an ultra-premium, "framed" look. Content is contained within a 1280px max-width, centered on the viewport.

- **Desktop (1200px+):** 12-column grid with 24px gutters. Sections should use 120px–160px of vertical padding to allow the midnight blue gradients space to breathe.
- **Tablet (768px - 1199px):** 8-column grid with 24px gutters and 40px side margins.
- **Mobile (Up to 767px):** 4-column grid with 16px gutters and 20px side margins.

Horizontal rhythm should follow a strict 8px baseline. Use expansive margins to separate high-level sections, reinforcing the minimalist philosophy.

## Elevation & Depth

Depth in this design system is achieved through **Tonal Layering** and **Glassmorphism**, specifically avoiding heavy black shadows.

1.  **Base Layer:** The darkest blue (#0a0f29) acts as the canvas.
2.  **Primary Surfaces:** Midnight Blue (#111a4a) surfaces use a 1px inner border of 10% white to define edges.
3.  **Floating Elements:** Cards and modals use a backdrop blur (20px) and a semi-transparent fill of #1a255e at 80% opacity.
4.  **Glow Accents:** Instead of shadows, use subtle "outer glows" with the primary blue color at low opacity (15%) to indicate elevation.

Linear gradients should flow from Top-Left (#1a255e) to Bottom-Right (#111a4a) to simulate a soft, ambient light source.

## Shapes

The shape language is **Soft (0.25rem)**. This slight rounding takes the edge off the high-contrast typography, making the interface feel more approachable and tailored.

- **Standard UI (Buttons, Inputs):** 4px (0.25rem) corner radius.
- **Large Containers (Cards, Modals):** 8px (0.5rem) corner radius.
- **Decorative Elements:** Use 1px gold strokes for "Ghost" buttons and horizontal dividers to maintain a lightweight, precise aesthetic.

## Components

### Buttons

- **Primary:** Solid Gold (#d4af37) with dark navy text. No border.
- **Secondary:** Ghost style with a 1px Gold border and Gold text.
- **Tertiary:** Transparent background with an underline decoration on hover.
- Button labels use bold Manrope.
- Hover may change color, background, border, or brightness, but buttons do not translate or lift on hover.

### Input Fields

Inputs should be dark-on-dark. Backgrounds use #0a0f29 with a 1px border of #1a255e. On focus, the border transitions to Gold.

### Cards

Cards are the primary vehicle for content. They feature a #111a4a background, a 1px border of #1a255e, and a subtle radial gradient emanating from the top-left corner.

When a card needs image-backed emphasis, use a layered background:

- Image position: `center right`
- Image fit: `cover`
- Overlay gradient: `linear-gradient(90deg, rgb(17, 26, 74) 0%, rgb(17 26 74 / 91%) 46%, rgb(17 26 74 / 74%) 100%), url(...)`
- Keep text and icon content in foreground over the gradient
- Use this pattern sparingly for one featured service or highlight card

### Navigation

The navigation bar should be a persistent "Glass" element using a 40px backdrop blur and a thin bottom border of #d4af37 at 20% opacity.

### Motion

Global reveal uses a scroll progress model, not a binary visible state.

- Mark revealable blocks with `data-scroll-target="true"`.
- Drive opacity and blur from `--scroll-fade-progress`.
- Default fade window is 40% of viewport height.
- Fade in and fade out follow scroll progress smoothly.
- Respect `prefers-reduced-motion` and keep content fully visible there.

### Additional Elements

- **Selection Controls:** Checkboxes and radios use Gold for the "checked" state.
- **Dividers:** Use ultra-thin (0.5px) dividers in #1a255e to separate list items without breaking the visual flow.
