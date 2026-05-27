# Discovery & Scripting Schemes — Phase 4: Premium Interactivity & Modals

This research document defines the JS structures, regular expressions, and callback listeners required for our Single Page Application interactive elements.

---

## 1. View Toggler Controller
To switch modes instantly between the Kajabi Portfolio Showcase and the YourBrand Live Demo:
- Selector buttons inside `#viewToggle` have `data-view="showcase"` and `data-view="demo"`.
- When clicked, we toggled `.showcase-mode` and `.demo-mode` on the `<body>` element.
- Shift panel states by toggling `.active` classes on `#showcase-panel` and `#demo-panel`.
- An integrated switcher link in the Showcase hero ("Explore Live Demo") triggers the same toggle slider.

---

## 2. Testimonial Sliding Carousel
To create a premium testimonial slider with Sarah J. and simulated participants:
- Set up an array of slide DOM elements: `const slides = document.querySelectorAll('.testimonial-slide');`.
- Set up an array of dot indicators: `const dots = document.querySelectorAll('#sliderDots .dot');`.
- Maintain an active index `let currentSlide = 0;`.
- A function `goToSlide(index)` that:
  1. Removes `.active` from the current active slide and dot.
  2. Adds `.active` to the new target slide and dot.
  3. Updates `currentSlide` index.
- An automatic transition timer running `setInterval(nextSlide, 6000)` that pauses on mouse-hover to ensure a premium user experience.

---

## 3. Dynamic Event Registration Modals
Clicking "Register Now" on any event calendar card:
- Triggers a listener that extracts the target event title from the card's `data-event` attribute.
- Injects this title dynamically into `#modalEventTitle` inside `#eventModal`.
- Adds the `.active` class to `#eventModal` to trigger the glassmorphic CSS blur fade-in animation.
- Listens for overlay outside-clicks or "close" button clicks to cleanly fade out the modal.

---

## 4. Live Form Validations & Toast Notifications
We have three form instances (Newsletter signup banner, Contact Message form, and Event Popup modal form):
- **Validation Criteria**:
  - Name: `length > 1`.
  - Email Regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- **Interactive Feedback**:
  - Invalid inputs glow red and shake briefly using custom CSS animation.
  - Successful submissions prevent standard redirects, reset the form input elements, fade out any active modals, and slide the `#notificationToast` up from the bottom for 4 seconds before cleanly auto-dismissing.
