# Graph Report - portfolio-website  (2026-11-10)

## Corpus Check
- 91 files · ~54,442 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 29 file(s) not represented in the graph (top: .css 20, (none) 8, .glb 1)

## Summary
- 616 nodes · 1127 edges · 55 communities (39 shown, 16 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2c7a1fa7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DitherVeil.jsx
- Hero.jsx
- steps
- Docs & Deployment
- OrbitPortrait.jsx
- dither-reveal.tsx
- DitheredObject.tsx
- projects.js
- pixel-led-display.tsx
- portfolio-website
- CLAUDE.md
- Content
- usercursor.tsx
- example-1/de.md
- example-1/en.md
- example-2/de.md
- example-2/en.md
- example-3/de.md
- example-3/en.md
- example-4/de.md
- example-4/en.md
- example-5/de.md
- example-5/en.md
- _template/de.md
- _template/en.md
- Projects
- main.jsx
- package.json
- dependencies
- chart-context.tsx
- scripts
- polar-root.tsx
- ToggleGroup.jsx
- dither-paint.ts
- palette.ts
- radar-canvas.tsx
- polar-context.tsx
- ProjectRadar.jsx
- utils.js
- ditherInk.js

## God Nodes (most connected - your core abstractions)
1. `react` - 38 edges
2. `useLanguage()` - 29 edges
3. `createDitheredObject()` - 22 edges
4. `usePrefersReducedMotion()` - 17 edges
5. `OrbitPortrait()` - 16 edges
6. `Hero()` - 14 edges
7. `ProjectDialog()` - 12 edges
8. `RadarCanvas()` - 12 edges
9. `gsap` - 11 edges
10. `About()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Deploy to GitHub Pages Workflow` --shares_data_with--> `Vite`  [INFERRED]
  .github/workflows/deploy.yml → README.md
- `Deploy to GitHub Pages Workflow` --implements--> `GitHub Pages Deployment`  [EXTRACTED]
  .github/workflows/deploy.yml → README.md
- `Portfolio Website README` --references--> `Deploy to GitHub Pages Workflow`  [EXTRACTED]
  README.md → .github/workflows/deploy.yml
- `404 Not Found Page` --references--> `index.html App Shell`  [EXTRACTED]
  public/404.html → index.html
- `AppShell()` --calls--> `About()`  [EXTRACTED]
  src/App.jsx → src/components/About/About.jsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **GitHub Pages Deployment Pipeline** — github_workflows_deploy_deploy_workflow, readme_github_pages, readme_overview, public_404_not_found_page [INFERRED 0.75]

## Communities (55 total, 16 thin omitted)

### Community 0 - "DitherVeil.jsx"
Cohesion: 0.36
Nodes (7): ogl@^1.0.11, ogl, DitherVeil(), fitScale(), hexToRgb(), ORDERED, wanderAt()

### Community 2 - "Hero.jsx"
Cohesion: 0.05
Nodes (52): react, App(), AppShell(), CELLS, glow(), modulo(), opacityAt(), PERIMETER (+44 more)

### Community 3 - "steps"
Cohesion: 0.07
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 4 - "Docs & Deployment"
Cohesion: 0.22
Nodes (11): Deploy to GitHub Pages Workflow, index.html App Shell, 404 Not Found Page, CSS Modules, Design Tokens File (src/styles/tokens.css), GitHub Pages Deployment, GSAP (animation library), Lenis (smooth scroll library) (+3 more)

### Community 5 - "OrbitPortrait.jsx"
Cohesion: 0.07
Nodes (48): gsap, About(), clamp01(), clamp01(), FlyingHeading(), alphaMask(), axis, BAYER (+40 more)

### Community 6 - "dither-reveal.tsx"
Cohesion: 0.15
Nodes (12): clamp(), DEFAULTS, DITHER_INDEX, DitherMotion, DitherPointer, DitherReveal(), DitherRevealProps, imageURL() (+4 more)

### Community 7 - "DitheredObject.tsx"
Cohesion: 0.07
Nodes (52): AssetKind, buildShapes(), CAMERA_DIR, cameraDirection(), canvasDimensionLimits, createCanvasResizeObserver(), createDitheredObject(), adoptModel() (+44 more)

### Community 8 - "projects.js"
Cohesion: 0.20
Nodes (14): buildLanguage(), dictionary, files, LANGUAGES, site, parse(), asList(), assets (+6 more)

### Community 9 - "pixel-led-display.tsx"
Cohesion: 0.09
Nodes (27): LedName(), pitchForViewport(), toRgb(), StrokeName(), toRgb(), buildColumns(), Direction, DotShape (+19 more)

### Community 10 - "portfolio-website"
Cohesion: 0.40
Nodes (4): Build, Local development, portfolio-website, Stack

### Community 12 - "Content"
Cohesion: 0.50
Nodes (3): Common edits, Content, How a file is built

### Community 13 - "usercursor.tsx"
Cohesion: 0.24
Nodes (10): framer-motion@^14.9.0, framer-motion, ClassNames, COMPONENT_DEFAULTS, CursorLayer(), __OriginkitBase_UserCursor(), __originkitPresetProps, Props (+2 more)

### Community 21 - "example-1/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 22 - "example-1/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 23 - "example-2/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 24 - "example-2/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 25 - "example-3/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 26 - "example-3/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 27 - "example-4/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 28 - "example-4/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 29 - "example-5/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 30 - "example-5/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 31 - "_template/de.md"
Cohesion: 0.33
Nodes (5): Ergebnis, Gelernt, Problem, Rückschläge, Vorgehen

### Community 32 - "_template/en.md"
Cohesion: 0.33
Nodes (5): Approach, Learnt, Problem, Result, Setbacks

### Community 33 - "Projects"
Cohesion: 0.40
Nodes (4): Add a project, en.md / de.md (one per language), project.md (same for every language), Projects

### Community 42 - "main.jsx"
Cohesion: 0.14
Nodes (10): @fontsource/barlow-condensed@^5.3.0, @fontsource/silkscreen@^5.3.0, @fontsource-variable/exo-2@^5.3.0, @fontsource/work-sans@^5.3.0, react-dom@^19.2.8, @fontsource/barlow-condensed, @fontsource/silkscreen, @fontsource-variable/exo-2 (+2 more)

### Community 43 - "package.json"
Cohesion: 0.15
Nodes (15): devDependencies, oxlint@^1.81.0, @types/react@^19.2.18, @types/react-dom@^19.2.7, vite@^8.3.0, @vitejs/plugin-react@^6.1.1, name, private (+7 more)

### Community 44 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, d3-scale@^4.0.3, d3-shape@^3.2.1, gsap@^3.15.0, @heroicons/react@^2.2.0, js-yaml@^5.5.0, lenis@^1.3.26, react@^19.2.8 (+6 more)

### Community 45 - "chart-context.tsx"
Cohesion: 0.16
Nodes (18): d3-scale, ChartContext, ChartContextValue, ROOT_OF, Row, SeriesKind, SeriesSpec, StrokeVariant (+10 more)

### Community 46 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 47 - "polar-root.tsx"
Cohesion: 0.18
Nodes (15): ChartConfig, Margins, CommonChartContext, BloomInput, axisAtAngle(), PolarChartContext, DEFAULT_POLAR_MARGINS, layerOf() (+7 more)

### Community 48 - "ToggleGroup.jsx"
Cohesion: 0.25
Nodes (6): @base-ui/react@^1.9.0, motion@^13.4.0, @base-ui/react, motion, PRESS_TRANSITION, SPRING_SNAPPY

### Community 49 - "dither-paint.ts"
Cohesion: 0.12
Nodes (14): BAYER, BloomBlend, BloomConfig, BloomLevel, BloomStyle, BORDER_ALPHA, CELL, clamp01() (+6 more)

### Community 50 - "palette.ts"
Cohesion: 0.20
Nodes (11): CommonChart, TooltipItem, useCommonChart(), DitherColor, PALETTE, Rgb, rgb(), Seed (+3 more)

### Community 51 - "radar-canvas.tsx"
Cohesion: 0.31
Nodes (12): backingSize(), bloomLayerStyle(), easeInOutCubic(), prefersReducedMotion(), usePolarChart(), distToPolygonEdge(), pointInPolygon(), polarX() (+4 more)

### Community 52 - "polar-context.tsx"
Cohesion: 0.20
Nodes (12): ChartType, useRevision(), seedOfColor(), PolarChartContextValue, ROOT_OF, Row, usePolarController(), PieSlice (+4 more)

### Community 53 - "ProjectRadar.jsx"
Cohesion: 0.33
Nodes (6): AreaVariant, usePolarPart(), RadarChart(), Radar(), RadarProps, ProjectRadar()

### Community 54 - "utils.js"
Cohesion: 0.33
Nodes (5): clsx@^2.1.1, tailwind-merge@^3.7.0, clsx, tailwind-merge, cn()

### Community 55 - "ditherInk.js"
Cohesion: 0.60
Nodes (5): hexToRgb(), readAccent(), readAccentInk(), readInk(), readToken()

## Knowledge Gaps
- **5 isolated node(s):** `404 Not Found Page`, `CSS Modules`, `Design Tokens File (src/styles/tokens.css)`, `GSAP (animation library)`, `Lenis (smooth scroll library)`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 252 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Hero.jsx` to `DitherVeil.jsx`, `OrbitPortrait.jsx`, `dither-reveal.tsx`, `DitheredObject.tsx`, `pixel-led-display.tsx`, `main.jsx`, `package.json`, `dependencies`, `chart-context.tsx`, `usercursor.tsx`, `polar-root.tsx`, `palette.ts`, `radar-canvas.tsx`, `polar-context.tsx`, `ProjectRadar.jsx`?**
  _High betweenness centrality (0.371) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `createDitheredObject()` (e.g. with `resetView()` and `resize()`) actually correct?**
  _`createDitheredObject()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `404 Not Found Page`, `CSS Modules`, `Design Tokens File (src/styles/tokens.css)` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Hero.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.053305879661404716 - nodes in this community are weakly interconnected._
- **Why does `useLanguage()` connect `Hero.jsx` to `ProjectRadar.jsx`, `OrbitPortrait.jsx`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.06653225806451613 - nodes in this community are weakly interconnected._
- **Should `OrbitPortrait.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._