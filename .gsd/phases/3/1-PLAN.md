---
phase: 3
plan: 1
wave: 1
---

# Plan 3.1: YourBrand Live Demo Construction

## Objective
Implement all sections of the fully functional "YourBrand" Coaching & Community brand template within the Demo viewport panel. This covers the template header navigation, sunset hero, olive features ribbon, programs grid, lead capture banner, testimonials, offset About section, services, upcoming event calendars, contact columns, and multi-column footer.

## Context
- [.gsd/SPEC.md](file:///c:/PROJECTS/contra/kajabi/.gsd/SPEC.md)
- [.gsd/REQUIREMENTS.md](file:///c:/PROJECTS/contra/kajabi/.gsd/REQUIREMENTS.md)
- [.gsd/phases/3/RESEARCH.md](file:///c:/PROJECTS/contra/kajabi/.gsd/phases/3/RESEARCH.md)
- [index.html](file:///c:/PROJECTS/contra/kajabi/index.html)
- [style.css](file:///c:/PROJECTS/contra/kajabi/style.css)

## Tasks

<task type="auto">
  <name>Build YourBrand HTML Template Sections</name>
  <files>index.html</files>
  <action>
    Modify index.html inside the `<div id="demo-panel">` element.
    - Remove the temporary loading placeholder.
    - Add the **YourBrand Navigation Header** (logo, nav links, and CTA button).
    - Add the **Sunset Hero** section wrapping the title, lead description, and CTAs.
    - Add the olive **Features Ribbon Bar** detailing transformational programs, live events, and supportive community.
    - Add the **Programs Grid** containing the three program cards (Personal Growth, Mindset, Leadership), each referencing their corresponding generated PNG image in `assets/`.
    - Add the **Lead Capture Form Banner** wrapping first name and email inputs, and gold CTA button.
    - Add the **Testimonials Slider Container** containing Sarah J.'s profile picture, quote, and navigation dots.
    - Add the **About Us** section with the mission statement on the left and the modern interior room photo `assets/about_room.png` on the right.
    - Add the **Our Services & Programs** grid mapping out Coaching, Programs, and Resources cards.
    - Add the **Upcoming Events** calendar listing three webinar, workshop, and Q&A cards with date badges and register triggers.
    - Add the **Contact Us** form grid mapping out physical coordinates on the left and message input fields on the right.
    - Add the **YourBrand Template Footer** showing brand details, link lists, and quick newsletter signups.
  </action>
  <verify>
    Powershell command:
    Select-String -Path "index.html" -Pattern "demo-hero", "features-bar", "program-card", "demo-about", "calendar-card"
  </verify>
  <done>
    index.html is successfully updated with all semantic, copy-accurate YourBrand template HTML elements.
  </done>
</task>

<task type="auto">
  <name>Implement YourBrand CSS Grids & Styling</name>
  <files>style.css</files>
  <action>
    Append YourBrand coaching styling systems at the bottom of style.css (before the media queries or within appropriate scopes).
    - Style the template **header** with clean spacing and hover lines.
    - Style the **Sunset Hero** using a flex container with a solid background overlay (`rgba(28, 49, 36, 0.45)`) set over the generated `assets/hero_coaching.png` background image to ensure rich, organic text contrast.
    - Style the full-width olive **Features Ribbon Bar** using sage green backgrounds and gold-bordered quick highlight cells.
    - Style the **Programs Grid**: Align program cards in a 3-column layout. Set rounded corners, hidden overflows, card content text, and hover scale-up transforms.
    - Style the dark forest green **Lead Capture Banner** with side-by-side inputs and metallic brass CTA button.
    - Style the **Testimonial** slide quote, including italic text details, gold quote quote-mark graphics, and centered profile avatar sizing.
    - Style the **About Us** section in a clean grid, implementing an offset background overlay shadow under the generated living room photo `assets/about_room.png`.
    - Style the **Services & Programs** card boxes.
    - Style the **Upcoming Events**: Design custom calendar badges (bold month and large day numbers), shadow borders on card layouts, and hover button transitions.
    - Style the **Contact Us** input cells, label text grids, and form alignments.
    - Style the multi-column **Footer** with dark forest green backgrounds, white secondary link lists, and bottom copyright margins.
  </action>
  <verify>
    Powershell command:
    Select-String -Path "style.css" -Pattern "\.demo-hero", "\.features-bar", "\.program-card", "\.calendar-card"
  </verify>
  <done>
    style.css contains all styling sheets, grids, custom variables overlays, and layout codes for the YourBrand Live Demo template.
  </done>
</task>

## Success Criteria
- [ ] index.html contains all YourBrand structural HTML code.
- [ ] style.css contains all visual styling guidelines, typography offsets, and grid codes.
- [ ] All generated stock assets (sunset, interior, testimonial, program covers) load seamlessly.
- [ ] Full responsiveness operational on both desktop and simulated viewports.
