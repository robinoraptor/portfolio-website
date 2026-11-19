---
# What is the same in every language. See ../README.md for all keys.
category: hardware        # hardware | research
order: 10                 # smaller comes first
featured: false           # true = shown right away, false = behind "Show all projects"
year: 2025
cover: cover.svg          # the picture on the card (a file in this folder)
# coverLight: cover-light.webp   # optional: a different one for light mode (cover is then for dark mode)
card:                     # how the picture sits on the card (all optional)
  imageWidth: 200         # in px
  imagePosition: flow     # flow = under the name | bottom = hangs out of the bottom edge, centered
  fadeBottom: false       # true = the picture fades into the card at the bottom
# soon: true              # shows a "Coming soon" badge; the card cannot be opened
links:
  - type: github
    url: https://github.com/
radar:                    # how much of the work each field took, 0 (none) to 4 (main focus)
  research: 2
  interaction: 2
  design: 2
  software: 2
  electronics: 2
  mechanics: 2
tools:                    # a name, or written out with a logo and a link:
  - Tool one
  - Tool two
# - name: Tool three
#   icon: tool-three.svg    # an SVG in this folder (or in src/content/tools/)
#   url: https://example.com
#   mono: true              # draw the icon in the text color (for one-color logos)
gallery:
  - file: cover.svg
    size: wide            # small | wide | tall | large
# model: model.glb        # optional 3D model
# modelView:             # optional: how the model is first seen
#   elevation: 35         # degrees above the horizon; leave out for `auto`
#   azimuth: 0            # degrees around the model (0 = from the front)
---
