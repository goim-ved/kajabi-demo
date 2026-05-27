# Discovery & Styling Design System — Phase 1

This research document defines the design tokens, fonts, and assets required for the **Kajabi Showcase & YourBrand Live Demo** implementation.

---

## 1. Typography & Hierarchy
To achieve the premium, warm editorial look seen in the mockups:
* **Headings**: `Playfair Display` (Serif). Elegant, editorial, with high letter-spacing adjustment.
* **Body/Interactions**: `Inter` or `Outfit` (Sans-Serif). Clean, neutral, high readability.
* **CSS Hierarchy**:
  - `h1` / Hero: `4.5rem` (Playfair Display, font-weight 700, line-height 1.1)
  - `h2` / Section Headers: `2.5rem` (Playfair Display, font-weight 600, line-height 1.2)
  - `h3` / Card Headers: `1.5rem` (Playfair Display, font-weight 600, line-height 1.3)
  - Body Text: `1rem` (Inter, font-weight 400, line-height 1.6, color `hsl(0, 0%, 20%)`)

---

## 2. Harmonious Organic Color Palette
Derived from the uploaded mockup image, using highly flexible HSL tokens:

```css
:root {
  /* Brand Cream/Warm Beiges */
  --bg-primary: hsl(36, 40%, 97%);      /* Light Cream background */
  --bg-secondary: hsl(36, 30%, 93%);    /* Cream-beige cards background */
  --bg-dark-green: hsl(140, 24%, 12%);  /* Dark forest green footer/accent banner */
  
  /* Brand Greens & Sage */
  --color-primary: hsl(140, 24%, 15%);  /* Deep Forest Green (headings, hero accents) */
  --color-sage: hsl(140, 16%, 42%);     /* Warm Olive Sage (text, secondary icons) */
  
  /* Metallic Accent Gold (Brushed Brass) */
  --color-gold: hsl(38, 48%, 56%);      /* Buttons, badge borders, highlights */
  --color-gold-hover: hsl(38, 48%, 46%);/* Darker gold for interactive transitions */
  
  /* Neutrals & Dark States */
  --text-dark: hsl(0, 0%, 12%);         /* Deep Charcoal for high readability */
  --text-muted: hsl(0, 0%, 40%);        /* Soft grey for meta data/subtitles */
  --white: hsl(0, 0%, 100%);
  
  /* Glassmorphism & UI Shadows */
  --glass-bg: rgba(255, 255, 255, 0.4);
  --glass-border: rgba(255, 255, 255, 0.4);
  --shadow-premium: 0 20px 40px -15px rgba(28, 49, 36, 0.08), 
                    0 1px 3px rgba(0, 0, 0, 0.02);
  --transition-smooth: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  --radius-card: 16px;
  --radius-button: 30px;
}
```

---

## 3. High-Fidelity Asset Generation Matrix
We will use our image generator to generate premium assets with these exact prompts to ensure visual beauty:

1. **`hero_coaching.png`**
   * **Prompt**: `A beautiful premium photo of a young woman sitting on top of a rocky mountain edge, looking out at a stunning golden hours sunset overlooking soft cloud layers, scenic landscape, natural organic color palette, professional photography, clean background.`
2. **`about_room.png`**
   * **Prompt**: `A bright, modern, minimalist interior design photo of a contemporary living room. Large window with soft daylight, white walls, clean beige couch, a tall olive green houseplant in a ceramic pot on the right, high-end organic aesthetic.`
3. **`sarah_profile.png`**
   * **Prompt**: `A friendly, elegant professional portrait of a woman in her 30s smiling at the camera, clean outdoor lighting, blurry trees and soft bokeh background, high-end lifestyle portrait.`
4. **`program_personal.png`**
   * **Prompt**: `A young woman journaling at a rustic oak desk in a bright, sunlit room, aesthetic interior, soft morning light, focused overhead shot, warm modern colors.`
5. **`program_mindset.png`**
   * **Prompt**: `A serene, peaceful forest stream with crystal clear water flowing over small smooth stones, deep lush green trees, sunlight rays beaming through the leaves, zen and wellness vibe.`
6. **`program_leadership.png`**
   * **Prompt**: `A group of modern professional adults sitting around a sleek conference table in a bright, modern office space, collaborating and smiling, warm editorial photography style.`

---

## 4. Multi-View SPA Toggle Layout
To integrate both the Showcase page and the YourBrand Demo:
* The page has a permanent top bar (`.switcher-bar`) with a glassmorphism style (`backdrop-filter`).
* A sliding pill button toggles active state.
* The body has a container `.main-viewport` with two children: `.showcase-panel` and `.demo-panel`.
* When Showcase mode is active: `.demo-panel` has `display: none` or `opacity: 0` and is shifted out of view. A CSS transition fades `.showcase-panel` in.
* Toggling shifts the active viewport with a buttery-smooth fade-slide effect.
