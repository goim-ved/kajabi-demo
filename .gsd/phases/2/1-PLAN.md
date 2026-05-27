---
phase: 2
plan: 1
wave: 1
---

# Plan 2.1: Kajabi Portfolio Showcase Construction

## Objective
Implement all sections of the high-converting Kajabi Custom Design services page ("Your Kajabi Website. Built for Impact") within the Showcase panel. This covers the desktop mockup, key features, 5-stage process, deliverables checklist, integration logos grid, timeline, and footer conversion banner.

## Context
- [.gsd/SPEC.md](file:///c:/PROJECTS/contra/kajabi/.gsd/SPEC.md)
- [.gsd/REQUIREMENTS.md](file:///c:/PROJECTS/contra/kajabi/.gsd/REQUIREMENTS.md)
- [.gsd/phases/2/RESEARCH.md](file:///c:/PROJECTS/contra/kajabi/.gsd/phases/2/RESEARCH.md)
- [index.html](file:///c:/PROJECTS/contra/kajabi/index.html)
- [style.css](file:///c:/PROJECTS/contra/kajabi/style.css)

## Tasks

<task type="auto">
  <name>Build HTML Showcase Section Elements</name>
  <files>index.html</files>
  <action>
    Modify index.html inside the `<div id="showcase-panel">` element.
    - Remove the temporary loading placeholder.
    - Add the **Showcase Hero** section with a text column (Title, subtitle, and primary/secondary button triggers) and a mockup column (containing an inline SVG representing a gorgeous, clean desktop monitor displaying the Kajabi logo).
    - Add the **Overview & Features** section wrapping a description text column and a key features checklist column with bespoke SVG check icons.
    - Add the **My Process** flow section detailing steps 1 to 5, each with a custom inline SVG process icon (Discover, Plan, Design, Develop, Launch).
    - Add the **Deliverables & Integrations** section, containing the left deliverables checklist and the right tools panel containing high-fidelity SVGs of integration logos (Kajabi, ConvertKit, ActiveCampaign, Calendly, Zoom, and Google Analytics).
    - Add the **Timeline & Revision Policy** blocks.
    - Add the Showcase conversion footer banner: `"Your Vision. My Expertise. Our Success."` with a primary contact button linking to our dynamic overlay contact modal.
  </action>
  <verify>
    Powershell command:
    Select-String -Path "index.html" -Pattern "showcase-hero", "process-flow", "tools-grid"
  </verify>
  <done>
    index.html is updated with all required showcase visual sections and semantic markup correctly declared.
  </done>
</task>

<task type="auto">
  <name>Implement CSS Showcase Layouts & Styling</name>
  <files>style.css</files>
  <action>
    Append showcase layout styles in style.css.
    - Style the **Showcase Hero** with a fluid grid, premium text alignments, and a glassmorphic desktop monitor screen effect utilizing soft dropshadows, white borders, and subtle gradient backgrounds.
    - Style the **Overview & Key Features** grid using custom vertical borders, accent-filled checklist lines, and gold list-bullet details.
    - Style the **My Process** flow: Use a flex container with connecting arrows. Create a beautiful responsive block that stacks vertically on smaller viewports. Customize hover lift transformations on process step cards.
    - Style the **Deliverables & Integrations** grid, with custom icon cards representing the integration logo panels, utilizing soft hover shadows and border-radius styles.
    - Style the timeline badges, policy blocks, and the forest green conversion banner at the bottom.
  </action>
  <verify>
    Powershell command:
    Select-String -Path "style.css" -Pattern "\.showcase-hero", "\.process-step", "\.tool-card"
  </verify>
  <done>
    style.css contains all styling systems, layout grids, animations, and typography alignments for the Kajabi services showcase page.
  </done>
</task>

## Success Criteria
- [ ] index.html contains all Showcase structural HTML code.
- [ ] style.css contains all modern styling specifications.
- [ ] All integration logo SVG elements render in high-fidelity.
- [ ] Responsive behavior functional on desktop and simulated mobile viewports.
