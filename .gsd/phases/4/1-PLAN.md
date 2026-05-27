---
phase: 4
plan: 1
wave: 1
---

# Plan 4.1: Premium Interactivity & Logic Scripting

## Objective
Create the primary JavaScript interactive layer in `script.js`. This drives the glassmorphic view switcher toggles, automated circular testimonial carousel sliders, dynamic event registration overlay modals, and real-time form validation alerts with animated success toast overlays.

## Context
- [.gsd/SPEC.md](file:///c:/PROJECTS/contra/kajabi/.gsd/SPEC.md)
- [.gsd/REQUIREMENTS.md](file:///c:/PROJECTS/contra/kajabi/.gsd/REQUIREMENTS.md)
- [.gsd/phases/4/RESEARCH.md](file:///c:/PROJECTS/contra/kajabi/.gsd/phases/4/RESEARCH.md)
- [index.html](file:///c:/PROJECTS/contra/kajabi/index.html)
- [style.css](file:///c:/PROJECTS/contra/kajabi/style.css)

## Tasks

<task type="auto">
  <name>Initialize View Switcher & Testimonial Carousel Mechanics</name>
  <files>script.js</files>
  <action>
    Create script.js in the root directory.
    - Set up event listeners on `#viewToggle` buttons. When clicked, toggle the `body` class (`showcase-mode` vs `demo-mode`) and toggle active classes on `#showcase-panel` and `#demo-panel`.
    - Handle the "Explore Live Demo" CTA link inside the Showcase hero to seamlessly trigger the toggle to Demo mode.
    - Write the **Testimonial Slider** engine:
      - Select all `.testimonial-slide` and `#sliderDots .dot` elements.
      - Implement a circular transition function `goToSlide(index)` that removes and appends active CSS classes.
      - Add click listeners to dots to jump directly to slides.
      - Set up an automatic 6-second interval sliding timer. Add mouseenter and mouseleave listeners to the testimonial block to cleanly pause and resume the automatic timer.
  </action>
  <verify>
    Powershell command:
    Test-Path "script.js"
  </verify>
  <done>
    script.js is initialized with core mode-switcher logic and a fully sliding testimonial carousel engine.
  </done>
</task>

<task type="auto">
  <name>Build Dynamic Modals & Form input validations</name>
  <files>script.js</files>
  <action>
    Add dynamic overlay modal controls and form validation callbacks inside script.js.
    - Listen for event register trigger clicks (`.open-event-modal-trigger`). Retrieve the event name from the button's `data-event` attribute, inject it into the modal title element, and slide/fade the `#eventModal` overlay in.
    - Write event modal close logic: close on clicking `#modalClose`, close on clicking the backdrop overlay outside the card, or close on pressing the Escape key.
    - Wire up form submits for the newsletter signup, contact message form, and popup event modal:
      - Intercept standard browser actions with `e.preventDefault()`.
      - Validate name (min-length 2) and email inputs (standard regex check).
      - If input is invalid, apply a temporary error shake animation class to the field.
      - If valid, close any active modal overlay cards, trigger the `#notificationToast` with a custom message (sliding it up from the bottom), reset all form fields, and auto-dismiss the toast after 4 seconds.
  </action>
  <verify>
    Powershell command:
    Select-String -Path "script.js" -Pattern "open-event-modal-trigger", "preventDefault", "notificationToast"
  </verify>
  <done>
    script.js contains robust regex validations, overlay selectors, keyboard observers, and dynamic popup modal loaders.
  </done>
</task>

## Success Criteria
- [ ] script.js successfully created and linked.
- [ ] View toggling and slider carousels fully functional.
- [ ] Dynamic modals slide and close properly.
- [ ] Inputs validated using regex with visual warning states.
- [ ] Submit forms produce animated success toast popups.
