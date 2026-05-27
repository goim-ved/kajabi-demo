# Discovery & Auditing Schemes — Phase 5: Refinement & Verification

This auditing document defines the validation checklist, security scanner commands, and responsive checklist required for final verification of the **Kajabi Showcase & Live Demo** web application.

---

## 1. Compliance Security Scanning (Snyk)
Per the mandatory global security rules (`[user_global]`), we must scan all newly introduced code:
- **Scope**: `script.js`, `style.css`, `index.html`.
- **Method**: Call the eager/lazy tool `snyk_code_scan` on the directory `c:\PROJECTS\contra\kajabi`.
- **Goal**: Ensure zero security issues exist in our first-party scripts. If issues are found, they must be resolved immediately and rescanned.

---

## 2. Breakpoint Responsiveness Checklist
To guarantee visual excellence on all device displays, we must verify the layout scales flawlessly:
- **Mobile (320px – 480px)**:
  - Header switcher buttons scale down elegantly or compact.
  - Buttons expand to full width (`100%`) for easy thumbs clicks.
  - Process timeline steps stack vertically.
  - Deliverables, Timeline, and Integrations cards wrap into single-column layouts.
- **Tablets (600px – 992px)**:
  - Hero margins scale cleanly.
  - Two-column grids wrap into responsive vertical grids.
  - About Us offset shadows display correctly.
- **Desktop & Ultra-wide (1024px – 2560px)**:
  - Main containers max-width of `1280px` centered via margin offsets.
  - Transition animations (mode switches, slide panels) execute within 500ms with linear/ease eases.

---

## 3. Mandatory Empirical Walkthrough
A complete walkthrough will be summarized in `walkthrough.md` mapping out:
- Exact functional toggle switches.
- Testimonial slider loops.
- Active popups.
- Regex validations visual shakes.
