# Graph Report - portfolio-website  (2026-11-09)

## Corpus Check
- 75 files · ~37,541 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 27 file(s) not represented in the graph (top: .css 18, (none) 8, .glb 1)

## Summary
- 496 nodes · 837 edges · 49 communities (32 shown, 17 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2c7a1fa7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Hero.jsx
- dependencies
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
- package.json
- react
- scripts
- ScrollReveal.jsx
- ogl

## God Nodes (most connected - your core abstractions)
1. `react` - 27 edges
2. `useLanguage()` - 25 edges
3. `createDitheredObject()` - 21 edges
4. `usePrefersReducedMotion()` - 17 edges
5. `OrbitPortrait()` - 16 edges
6. `Hero()` - 14 edges
7. `gsap` - 11 edges
8. `ProjectDialog()` - 11 edges
9. `About()` - 10 edges
10. `AppShell()` - 9 edges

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

## Communities (49 total, 17 thin omitted)

### Community 0 - "Hero.jsx"
Cohesion: 0.11
Nodes (20): canvasPadStyle, handStyle(), HUMAN_HAND, ROBOT_HAND, StrokeName(), toRgb(), DitherVeil(), fitScale() (+12 more)

### Community 1 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, clsx@^2.1.1, framer-motion@^14.9.0, gsap@^3.15.0, js-yaml@^5.5.0, motion@^13.4.0, react@^19.2.8, tailwind-merge@^3.7.0 (+7 more)

### Community 2 - "Hero.jsx"
Cohesion: 0.09
Nodes (29): App(), AppShell(), Footer(), Header(), handleLogoClick(), Hero(), LanguageToggle(), panelVariants (+21 more)

### Community 3 - "steps"
Cohesion: 0.07
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 4 - "Docs & Deployment"
Cohesion: 0.22
Nodes (11): Deploy to GitHub Pages Workflow, index.html App Shell, 404 Not Found Page, CSS Modules, Design Tokens File (src/styles/tokens.css), GitHub Pages Deployment, GSAP (animation library), Lenis (smooth scroll library) (+3 more)

### Community 5 - "OrbitPortrait.jsx"
Cohesion: 0.08
Nodes (40): About(), clamp01(), clamp01(), FlyingHeading(), alphaMask(), axis, BAYER, BOB_PERIODS (+32 more)

### Community 6 - "dither-reveal.tsx"
Cohesion: 0.15
Nodes (12): clamp(), DEFAULTS, DITHER_INDEX, DitherMotion, DitherPointer, DitherReveal(), DitherRevealProps, imageURL() (+4 more)

### Community 7 - "DitheredObject.tsx"
Cohesion: 0.07
Nodes (50): AssetKind, buildShapes(), CAMERA_DIR, cameraDirection(), canvasDimensionLimits, createCanvasResizeObserver(), createDitheredObject(), adoptModel() (+42 more)

### Community 8 - "projects.js"
Cohesion: 0.26
Nodes (10): LANGUAGES, parse(), asList(), assets, build(), byLanguage, sectionsOf(), slugs (+2 more)

### Community 9 - "pixel-led-display.tsx"
Cohesion: 0.12
Nodes (22): LedName(), pitchForViewport(), toRgb(), buildColumns(), Direction, DotShape, EXTRA, flickerNoise() (+14 more)

### Community 10 - "portfolio-website"
Cohesion: 0.40
Nodes (4): Build, Local development, portfolio-website, Stack

### Community 12 - "Content"
Cohesion: 0.50
Nodes (3): Common edits, Content, How a file is built

### Community 13 - "usercursor.tsx"
Cohesion: 0.31
Nodes (8): ClassNames, COMPONENT_DEFAULTS, CursorLayer(), __OriginkitBase_UserCursor(), __originkitPresetProps, Props, useIsStaticRenderer(), UserCursor()

### Community 21 - "example-1/de.md"
Cohesion: 0.33
Nodes (5): Aufgabe, Ergebnis, Reflexion, Tools & Tech-Stack, Vorgehen

### Community 22 - "example-1/en.md"
Cohesion: 0.33
Nodes (5): Outcome, Process, Reflection, Task, Tools & tech stack

### Community 23 - "example-2/de.md"
Cohesion: 0.33
Nodes (5): Aufgabe, Ergebnis, Reflexion, Tools & Tech-Stack, Vorgehen

### Community 24 - "example-2/en.md"
Cohesion: 0.33
Nodes (5): Outcome, Process, Reflection, Task, Tools & tech stack

### Community 25 - "example-3/de.md"
Cohesion: 0.33
Nodes (5): Aufgabe, Ergebnis, Reflexion, Tools & Tech-Stack, Vorgehen

### Community 26 - "example-3/en.md"
Cohesion: 0.33
Nodes (5): Outcome, Process, Reflection, Task, Tools & tech stack

### Community 27 - "example-4/de.md"
Cohesion: 0.33
Nodes (5): Aufgabe, Ergebnis, Reflexion, Tools & Tech-Stack, Vorgehen

### Community 28 - "example-4/en.md"
Cohesion: 0.33
Nodes (5): Outcome, Process, Reflection, Task, Tools & tech stack

### Community 29 - "example-5/de.md"
Cohesion: 0.33
Nodes (5): Aufgabe, Ergebnis, Reflexion, Tools & Tech-Stack, Vorgehen

### Community 30 - "example-5/en.md"
Cohesion: 0.33
Nodes (5): Outcome, Process, Reflection, Task, Tools & tech stack

### Community 31 - "_template/de.md"
Cohesion: 0.33
Nodes (5): Aufgabe, Ergebnis, Reflexion, Tools & Tech-Stack, Vorgehen

### Community 32 - "_template/en.md"
Cohesion: 0.33
Nodes (5): Outcome, Process, Reflection, Task, Tools & tech stack

### Community 33 - "Projects"
Cohesion: 0.40
Nodes (4): Add a project, en.md / de.md (one per language), project.md (same for every language), Projects

### Community 42 - "main.jsx"
Cohesion: 0.14
Nodes (10): @fontsource/barlow-condensed@^5.3.0, @fontsource/silkscreen@^5.3.0, @fontsource-variable/exo-2@^5.3.0, @fontsource/work-sans@^5.3.0, react-dom@^19.2.8, @fontsource/barlow-condensed, @fontsource/silkscreen, @fontsource-variable/exo-2 (+2 more)

### Community 43 - "package.json"
Cohesion: 0.17
Nodes (11): devDependencies, oxlint@^1.81.0, @types/react@^19.2.18, @types/react-dom@^19.2.7, vite@^8.3.0, @vitejs/plugin-react@^6.1.1, oxlint, @types/react (+3 more)

### Community 44 - "package.json"
Cohesion: 0.18
Nodes (10): @base-ui/react@^1.9.0, @heroicons/react@^2.2.0, lenis@^1.3.26, name, private, type, version, @base-ui/react (+2 more)

### Community 45 - "react"
Cohesion: 0.10
Nodes (23): gsap, react, CELLS, glow(), modulo(), opacityAt(), PERIMETER, smoothstep() (+15 more)

### Community 46 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 47 - "ScrollReveal.jsx"
Cohesion: 0.44
Nodes (8): clamp01(), clampToScroll(), easeBack(), easeOut(), glowAt(), paintPiece(), ScrollReveal(), smooth()

## Knowledge Gaps
- **5 isolated node(s):** `404 Not Found Page`, `CSS Modules`, `Design Tokens File (src/styles/tokens.css)`, `GSAP (animation library)`, `Lenis (smooth scroll library)`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 211 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `Hero.jsx`, `dependencies`, `Hero.jsx`, `OrbitPortrait.jsx`, `dither-reveal.tsx`, `DitheredObject.tsx`, `pixel-led-display.tsx`, `main.jsx`, `package.json`, `usercursor.tsx`, `ScrollReveal.jsx`?**
  _High betweenness centrality (0.260) - this node is a cross-community bridge._
- **What connects `404 Not Found Page`, `CSS Modules`, `Design Tokens File (src/styles/tokens.css)` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Hero.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11330049261083744 - nodes in this community are weakly interconnected._
- **Why does `gsap` connect `react` to `Hero.jsx`, `dependencies`, `OrbitPortrait.jsx`, `package.json`, `ScrollReveal.jsx`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `Hero.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08734693877551021 - nodes in this community are weakly interconnected._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.06653225806451613 - nodes in this community are weakly interconnected._