# DECISIONS.md — Architectural Decision Log

## ADR-01: Framework Selection
- **Status**: APPROVED
- **Date**: 2026-05-27
- **Context**: The client wants a website built exactly like the mockup with the highest possible visual quality and potential to land clients.
- **Decision**: Use Vanilla HTML5, CSS3, and JavaScript instead of a React framework or Tailwind.
- **Consequences**: Zero framework overhead, ultra-fast load speed (important for portfolios), absolute control over premium micro-animations, and easier client showcase hosting.

## ADR-02: Portfolio Integration (Seamless Option 4)
- **Status**: APPROVED
- **Date**: 2026-05-27
- **Context**: The mockup shows a Kajabi designer services sales page and a live brand site ("YourBrand"). The client wants to maximize client conversions.
- **Decision**: Build the services sales page ("Your Kajabi Website") as the primary entrance/showcase, and embed the "YourBrand" coaching site as an interactive, fully functional "Live Demo" template that users can switch to and test instantly via a premium glassmorphic top control bar.
- **Consequences**: Provides massive social proof of capability directly within the same page context. Highly engaging and professional.
