---
phase: 1
plan: 1
wave: 1
---

# Plan 1.1: Foundations & Premium Asset Library

## Objective
Establish a clean, lightning-fast foundation by implementing the HTML structure, typography, CSS design variables, and generating high-fidelity custom stock photography. This sets up our single-page application framework and switcher container before coding individual view panels.

## Context
- [.gsd/SPEC.md](file:///c:/PROJECTS/contra/kajabi/.gsd/SPEC.md)
- [.gsd/REQUIREMENTS.md](file:///c:/PROJECTS/contra/kajabi/.gsd/REQUIREMENTS.md)
- [.gsd/phases/1/RESEARCH.md](file:///c:/PROJECTS/contra/kajabi/.gsd/phases/1/RESEARCH.md)

## Tasks

<task type="auto">
  <name>Initialize index.html Skeleton & Structure</name>
  <files>index.html</files>
  <action>
    Create index.html in the root directory.
    - Set up standard HTML5 structure, title tag ("Premium Kajabi Design | Live Showcase"), and descriptive meta tags.
    - Link to Google Fonts (Playfair Display and Inter).
    - Link to style.css and script.js.
    - Create a top-fixed control bar `<header class="switcher-bar">` wrapping a logo and a pill toggle selector.
    - Create a main container `<main class="main-viewport showcase-active">` holding two panels: `<section id="showcase-view" class="active">` and `<section id="demo-view">`.
  </action>
  <verify>
    Powershell command:
    Test-Path "index.html"
  </verify>
  <done>
    index.html is successfully created with correct external resources linked and the shell layout container structure in place.
  </done>
</task>

<task type="auto">
  <name>Establish CSS Design Token variables & Foundations</name>
  <files>style.css</files>
  <action>
    Create style.css in the root directory.
    - Declare CSS `:root` custom properties matching the HSL values defined in RESEARCH.md.
    - Implement a reset and base rules (box-sizing, clean scrolling behavior, custom scrollbars, and fluid typography scale).
    - Style the fixed switcher-bar with backdrop-filter glassmorphism, gold accents, and dynamic toggle pill transitions.
    - Setup hidden/active transition utility classes for `.showcase-active` and `.demo-active` to shift and fade sections smoothly.
  </action>
  <verify>
    Powershell command:
    Test-Path "style.css"
  </verify>
  <done>
    style.css exists with comprehensive color tokens, structural page resets, switcher styling, and view panel transitions.
  </done>
</task>

<task type="auto">
  <name>Generate Premium Stock Photo Assets</name>
  <files>
    assets/hero_coaching.png
    assets/about_room.png
    assets/sarah_profile.png
    assets/program_personal.png
    assets/program_mindset.png
    assets/program_leadership.png
  </files>
  <action>
    Create the `assets/` directory.
    Using the `generate_image` tool, generate the 6 high-fidelity premium stock photos described in RESEARCH.md:
    1. `hero_coaching.png` (Coaching landscape sunset)
    2. `about_room.png` (Bright minimal interior living room)
    3. `sarah_profile.png` (Smiling woman natural portrait)
    4. `program_personal.png` (Cozy journaling woman)
    5. `program_mindset.png` (Serene forest river stream)
    6. `program_leadership.png` (Collaborative office workshop scene)
    Place each generated image exactly in the `assets/` folder.
  </action>
  <verify>
    Powershell command:
    Get-ChildItem -Path "assets" -File | Select-Object -Property Name, Length
  </verify>
  <done>
    assets/ folder is created containing all 6 generated high-quality, professional image assets ready to load.
  </done>
</task>

## Success Criteria
- [ ] index.html created with layout structure and correct fonts/scripts linked.
- [ ] style.css created with comprehensive design tokens and core responsive rules.
- [ ] All 6 high-fidelity assets generated and verifying under `assets/` folder.
- [ ] Basic view toggling structural animations functional.
