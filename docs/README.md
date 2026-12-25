# Documentation

Architecture and design documentation for the portfolio website.

## Contents

| Document | What it covers |
|---|---|
| [architecture.md](./architecture.md) | System overview, tech stack, key patterns, repo layout, environment variables |
| [routing.md](./routing.md) | Full route map, modal overlay slots, API endpoints |
| [content-system.md](./content-system.md) | JSON data store schema, content flow to pages, MDX pipeline, updating content |
| [components.md](./components.md) | Atomic design hierarchy, component catalogue, canvas effects, scroll-to-section |
| [theme-system.md](./theme-system.md) | Color schemes, CSS variables, backdrop effects, how to add new schemes/backdrops |

## Quick Reference

```
JSON store → lib helpers → generateStaticParams → static HTML
                                                 ↘ MDX compile → ContentPostPage

Edit src/data/content.json → commit → Netlify rebuild

ThemeContext → data-color-scheme on <html> → CSS variables → all components
            → backdropId → ActiveBackdrop → NodeGraph / MatrixRain / Starfield
```
