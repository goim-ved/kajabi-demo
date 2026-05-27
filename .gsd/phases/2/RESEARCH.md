# Discovery & Layout Schemes — Phase 2: Kajabi Portfolio Showcase

This document establishes the UI architecture, asset specifications, and HTML/CSS component structures for the Custom Kajabi Design services landing page.

---

## 1. Mapped Sections & Content Details
From the right column of the user's mockup image, the "Service Showcase" page requires these standard premium sections:

1. **Section 1: Showcase Hero**
   - Headings: `"Your Kajabi Website. Built for Impact."`
   - Description: `"A custom-built Kajabi website designed to elevate your brand, engage your audience and drive meaningful results."`
   - Hero Asset: A premium styled CSS/SVG Desktop Screen Mockup displaying the Kajabi logo.
2. **Section 2: Project Overview & Key Features**
   - Title: `PROJECT OVERVIEW` & `KEY FEATURES`
   - Left: Overview paragraph: `"I will design and develop a fully custom Kajabi website aligned with your brand guidelines..."`
   - Right (Features List):
     - ✓ Custom Design Aligned with Your Brand
     - ✓ Lead Capture Forms & CRM/Email Integrations
     - ✓ Webinar & Event Functionality
     - ✓ Mobile Optimized & SEO Best Practices
     - ✓ Analytics Setup & Performance Tracking
3. **Section 3: My Process Flow**
   - Title: `MY PROCESS`
   - Horizontal Flow steps (1 to 5) with custom vector icons:
     1. *DISCOVER* — Understand your brand, goals and audience.
     2. *PLAN* — Strategize structure, funnels and user journey.
     3. *DESIGN* — Create custom pages and design elements.
     4. *DEVELOP* — Build on Kajabi with integrations & functionality.
     5. *LAUNCH* — Test, optimize and launch your site.
4. **Section 4: Deliverables & Integrations Grid**
   - Title: `DELIVERABLES` & `TOOLS & INTEGRATIONS`
   - Left (Deliverables list):
     - A fully functional Kajabi website
     - Documentation of website structure, suggested funnels, and UX insights
     - Walkthrough video + live training for smooth handover
     - Post-launch support
   - Right (Integrations logo panel):
     - Kajabi, ActiveCampaign, ConvertKit, Calendly, Zoom, Google Analytics.
5. **Section 5: Estimates, Revision Policy, & Action Banner**
   - Title: `ESTIMATED TIMELINE` (4 - 6 Weeks) & `REVISION POLICY` (2 Rounds of Revisions)
   - Accent Footer Banner: `"Your Vision. My Expertise. Our Success."` + Contact button.

---

## 2. HD Vector SVG Strategies
To maintain ultra-sharp, high-performance rendering on retina screens and eliminate loading times, we will code pure SVG vectors for:
* **The Desktop Mockup Screen**: Inside a container with pure CSS shadows and reflection overlays.
* **Process Icons**: Sleek stroke-drawn icons (Discover, Plan, Design, Develop, Launch).
* **Integration Logos**: Clean, colored inline SVGs for Kajabi, ConvertKit, and Zoom.
* **Badges/Checkmarks**: Brushed brass gold checks (`✓`) and custom border outlines.

---

## 3. Visual Layout Architecture
We will use CSS Grid for:
- The Overview & Key Features section (Split `1fr 1.2fr` grid with responsive stack).
- The My Process flow (Flex row on desktop with smooth connection arrows, wrapping into responsive flex columns on mobile).
- The Deliverables & Integrations block (Split `1fr 1fr` layout).
- Timeline and Revisions blocks (Split layout).
