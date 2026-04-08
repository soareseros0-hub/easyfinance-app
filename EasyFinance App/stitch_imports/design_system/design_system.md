# The Design System: Editorial Fintech

## 1. Overview & Creative North Star: "The Fluid Ledger"
Most fintech applications feel like digital spreadsheets—cold, rigid, and constrained by boxes. This design system rejects the "box-model" in favor of **The Fluid Ledger**. Our North Star is an editorial-inspired experience that feels like a high-end financial journal. 

We break the "template" look through **intentional asymmetry** and **tonal depth**. Instead of dividing information with lines, we use varying "altitudes" of white and soft gray to guide the eye. By utilizing a high-contrast typography scale (pairing massive display type with ultra-refined labels), we create an authoritative yet breathable environment that treats a user's balance not just as a number, but as a story of growth.

---

## 2. Color Theory: Tonal Growth
The palette is rooted in a "Growth-First" philosophy. We use sophisticated, desaturated greens for prosperity and a deep, authoritative Indigo for primary navigation.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning. Separation must be achieved through:
1.  **Background Shifts:** Place a `surface_container_lowest` card atop a `surface_container_low` background.
2.  **Negative Space:** Use the Spacing Scale (specifically `8` to `12`) to define boundaries.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers.
*   **Base Layer:** `surface` (#f7f9fb) for the main application background.
*   **Secondary Layer:** `surface_container` (#eceef0) for sidebar or navigation regions.
*   **Action Layer:** `surface_container_lowest` (#ffffff) for the primary interactive cards (e.g., Transaction history).

### The "Glass & Gradient" Rule
To elevate the mobile experience, use **Glassmorphism** for floating navigation bars or modal headers.
*   **Token:** `surface` at 80% opacity with a `24px` backdrop-blur.
*   **Signature Texture:** Use a subtle linear gradient from `primary` (#061449) to `primary_container` (#1e2a5e) for Hero CTAs to give them a "vaulted" depth that flat colors lack.

---

## 3. Typography: Editorial Authority
We utilize **Inter** to maintain a clean, sans-serif look that prioritizes legibility on small screens. The hierarchy is designed to highlight "Momentum Metrics."

*   **Display Scale (`display-lg` to `display-sm`):** Reserved exclusively for account balances and growth percentages. This high-impact type creates an immediate focal point.
*   **Headline Scale (`headline-lg` to `headline-md`):** Used for page titles and section headers.
*   **The "Label" Distinction:** Use `label-md` and `label-sm` in `on_surface_variant` (#45464f) with a letter-spacing of `0.05rem` to create a premium, "small-print" look for metadata.

*Director's Note: Never center-align body text. Keep all text left-aligned to maintain a strong vertical "axis" of readability.*

---

## 4. Elevation & Depth: Tonal Layering
Traditional shadows look "muddy." We achieve depth through light physics and layering.

### The Layering Principle
Do not use shadows for standard cards. Achieve "lift" by nesting:
*   Place a `surface_container_lowest` (Pure White) card on a `surface_container` background. The subtle shift in hex code is enough for the human eye to perceive hierarchy without visual clutter.

### Ambient Shadows
For floating elements (FABs or Modals), use **Ambient Shadows**:
*   **Blur:** `32px` to `64px`.
*   **Opacity:** 4%–6%.
*   **Color:** Tint the shadow with `primary` (#061449) rather than pure black to keep the UI feeling "clean."

### The Ghost Border Fallback
If a border is required for accessibility (e.g., input fields), use a **Ghost Border**:
*   **Token:** `outline_variant` (#c6c5d1) at **20% opacity**. It should be felt, not seen.

---

## 5. Components

### Cards & Containers
*   **Style:** No borders. Large radius (`lg`: `2rem` or `xl`: `3rem`).
*   **Spacing:** Content within cards must use a minimum of `6` (1.5rem) padding.
*   **Rule:** Forbid divider lines within lists inside cards. Use vertical white space (`4` or `5`) to separate line items.

### Buttons
*   **Primary:** `primary` (#061449) background with `on_primary` text. Radius: `full`.
*   **Secondary (Growth):** `secondary_container` (#6bfe9c) background with `on_secondary_container` (#00743a) text. This is used for "Add Money" or "Invest" actions.
*   **Tertiary:** Ghost style. No background, `primary` text weight set to Bold.

### The "Momentum" Input Field
*   **Style:** `surface_container_low` background with a `md` (1.5rem) corner radius.
*   **State:** On focus, the background transitions to `surface_container_lowest` with a `2px` ghost border of `primary`.

### Additional Component: The "Growth Chip"
*   A specialized chip for percentage changes.
*   **Positive:** `secondary_fixed` background with `on_secondary_fixed` text, using a small upward arrow icon.

---

## 6. Do’s and Don’ts

### Do
*   **DO** use `xl` (3rem) corner radii for large dashboard cards to emphasize the "soft" brand personality.
*   **DO** use `surface_bright` to highlight active states in navigation.
*   **DO** leave significantly more white space than you think is necessary. "Luxury is space."

### Don’t
*   **DON'T** use 100% black (#000000) for text. Always use `on_surface` (#191c1e).
*   **DON'T** use a shadow and a border at the same time. Choose one method of containment and stick to it.
*   **DON'T** use standard 4px or 8px "Default" rounding. This system requires the "oversized" roundness of `md` (1.5rem) or higher to feel intentional.

---

## 7. Technical Tokens Reference

| Token Name | Value | Usage |
| :--- | :--- | :--- |
| `primary` | #061449 | Primary Actions, Branding |
| `secondary` | #006d37 | Growth indicators, Positive Trends |
| `surface` | #f7f9fb | Main App Background |
| `radius-lg` | 2rem | Standard Card Rounding |
| `spacing-8` | 2rem | Standard Section Gutter |
| `display-lg` | 3.5rem | Account Balances |