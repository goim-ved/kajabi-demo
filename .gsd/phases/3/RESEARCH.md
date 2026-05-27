# Discovery & Layout Schemes — Phase 3: YourBrand Live Demo Sections

This document establishes the UI architecture, visual layouts, and asset assignments for the integrated "YourBrand" Coaching & Community brand template.

---

## 1. Mapped Sections & Content Details
From the left and middle columns of the user's mockup image, the "YourBrand" demo requires these sections:

1. **YourBrand Navigation Header**
   - Embedded inside `#demo-panel` (replicated for high-fidelity within the template context, distinct from our master switcher bar):
   - Logo: `YourBrand`
   - Links: `Home`, `About`, `Programs`, `Events`, `Resources`, `Contact`
   - CTA button: `Join the Community`
2. **Hero Section (`.demo-hero`)**
   - Background image: `assets/hero_coaching.png` (warm mountain sunset) with a dark overlay to ensure maximum text readability.
   - Text: `"Transform Your Life. Lead With Purpose."`
   - Subtitle: `"Programs, coaching and events designed to empower you to live with clarity, confidence and impact."`
   - CTAs: `.btn-primary` ("Explore Programs"), `.btn-secondary-white` ("Join Our Community").
3. **Features Ribbon Bar (`.features-bar`)**
   - Under the Hero, a full-width olive sage bar containing three horizontal columns with fine-drawn golden icons:
     - *Transformational Programs*: `Step-by-step experiences that create lasting change.`
     - *Live Events & Webinars*: `Connect, learn and grow with our expert community.`
     - *Supportive Community*: `Join a like-minded community that uplifts and inspires.`
4. **Programs Grid (`.programs-section`)**
   - Title: `Programs to Support Your Journey`
   - Subtitle: `Practical, proven and powerful programs created to help you grow.`
   - Three cards (`.program-card`) with images and descriptions:
     - **Personal Growth Program** (Image: `assets/program_personal.png`) — `Build confidence, clarity and habits for a thriving life. Learn More →`
     - **Mindset & Well-Being Program** (Image: `assets/program_mindset.png`) — `Cultivate resilience, peace and a positive mindset. Learn More →`
     - **Leadership Program** (Image: `assets/program_leadership.png`) — `Lead with purpose and create impact in your world. Learn More →`
5. **Newsletter Capture Banner (`.lead-capture-banner`)**
   - Heading: `Ready to Take the Next Step?`
   - Subtitle: `Join our community and get access to exclusive resources, updates and opportunities.`
   - Form fields: "First Name" and "Email Address" inputs side-by-side with a gold "Yes, I'm In!" button, set against a dark forest green background.
6. **Testimonials Slider Shell (`.testimonial-section`)**
   - Heading: `Loved by Our Community`
   - Center profile: `assets/sarah_profile.png` (Smiling portrait of Sarah J.)
   - Quote block: `“The programs have truly transformed my mindset and helped me create a life I love.” — Sarah J.`
   - Navigation slider indicators: Dots.
7. **About Us Section (`.demo-about`)**
   - Title: `About Us`
   - Left: Copy columns explaining the mission: `"We believe in the power of transformation and the impact of community..."` with a gold button "Our Story".
   - Right: Photo `assets/about_room.png` with a sleek offset shadow.
8. **Services Grid (`.demo-services`)**
   - Title: `Our Services & Programs`
   - Subtitle: `Explore our offerings designed to help you grow, lead and thrive.`
   - Three clean card blocks: Coaching, Programs, Resources.
   - Button below: "View All Programs".
9. **Upcoming Events List (`.demo-events`)**
   - Title: `Upcoming Events`
   - Subtitle: `Join our live events and webinars to learn, connect and grow.`
   - Three calendar cards with custom left-aligned date badges:
     - **May 24**: Live Webinar, `Mindset for Success`, May 24, 2026 • 7:00 PM EST. "Register Now" button.
     - **Jun 08**: Workshop, `Goal Setting Masterclass`, Jun 08, 2026 • 1:00 PM EST. "Register Now" button.
     - **Jun 20**: Live Q&A, `Ask Me Anything`, Jun 20, 2026 • 7:00 PM EST. "Register Now" button.
10. **Contact Us Form Section (`.demo-contact`)**
    - Split grid:
      - Left column: Direct Contact Info (Email: hello@yourbrand.com, Phone: (123) 456-7890, Location: 123 Inspire Way, Suite 100, Yourtown, ST 12345)
      - Right column: Clean message form with fields: First Name, Email Address, Message, and a "Send Message" gold button.
11. **Template Footer (`.demo-footer`)**
    - Columns: Logo/Description, Quick Links list, Resources list, and a "Stay Connected" newsletter block with quick-field inputs.
