---
name: animated-diagram
description: >-
  Generate interactive, animated SVG architecture diagrams and flowcharts as
  Antigravity Generative UI HTML artifacts with perspective filters, animated
  data-flow lines, clickable node details, and one-click SVG/PNG image export.
  Use this skill whenever the user asks to draw or visualize a system
  architecture diagram, deployment topology, flowchart, request lifecycle,
  CI/CD pipeline, or data flow diagram (e.g. "画架构图", "画流程图", "动画架构图",
  "animated diagram", "导出架构图图片").
---

# Animated Architecture & Flowchart Diagram

Create clean, interactive, animated SVG diagrams that render natively inside Antigravity chat (via `generative_ui`) and support one-click **SVG / 2x PNG image export** for docs, READMEs, and slides.

## Workflow

1. **Ground the Diagram in Real Facts**
   - When diagramming a codebase or deployment, inspect actual config/source files (e.g., `compose.yaml`, routes, proxy functions, `.env.example`) before drawing. Never invent components, ports, or protocols.
   - Distill the system into:
     - **Zones** (2–3 boundary containers, e.g., Edge / Cloud Server / External)
     - **Nodes** (6–10 crisp cards, 2–4 short lines each)
     - **Flows** (directed lines differentiated by protocol/status, with animated dashes for active/key paths)
     - **Perspectives** (3–4 filter tabs such as `全部`, `核心链路`, `认证/异步流`, `部署流`)

2. **Choose Layout & Placement**
   - Read [design-patterns.md](./references/design-patterns.md) for layout coordinates and flowchart vs. architecture patterns.
   - **Compact diagram** (<= ~430px total height, 1 toolbar row + diagram + 1 detail line): create as an HTML artifact in the conversation artifact directory (`UserFacing: true`, `RequestFeedback: false`) and embed inline using:
     ```markdown
     <agent-embed src="file:///<artifact_path>/<diagram-name>.html"></agent-embed>
     ```
   - **Large/complex diagram** (> 450px tall, e.g., > 12 nodes or deep vertical swimlanes): deliver as a standalone side-pane artifact (no `<agent-embed>`, link to the artifact file) so it never clips or scrolls awkwardly inside chat.

3. **Build From the Starter Template**
   - Base the HTML artifact on [template.html](./resources/template.html).
   - Follow all Antigravity `generative_ui` constraints:
     - Load only the allowlisted Tailwind script: `https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js` (no other external CDNs).
     - Use semantic theme variables (`var(--card)`, `var(--background)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--card-border)`, `var(--primary)`, `var(--primary-foreground)`, `var(--success)`, `var(--warning)`, `var(--error)`, `var(--chart-1..6)`). Never hardcode dark/light hex colors or declare `:root` color fallbacks.
     - Keep flush inline body (`bg-transparent text-[var(--foreground)] antialiased p-0 m-0`) and never set `h-screen` / `100vh` / `height: 100%` on top-level containers.
     - Keep all text **>= 12px** (`text-xs` in HTML, `font-size="12"` or larger in SVG).
     - Wrap `<svg>` in `overflow-x-auto` with a sensible `min-w-[...]` so narrow/mobile viewports scroll horizontally instead of shrinking text to unreadable sizes.

4. **Include Interactivity & Image Export**
   - **Perspective tabs**: toggle `.dimmed` on non-matching nodes/arrows so users can trace one flow at a time.
   - **Click-to-inspect**: clicking any `.arch-node` updates the bottom detail strip with exact ports, paths, or config notes (`data-info`).
   - **One-click SVG & PNG export**: keep the template's built-in `导出 SVG` and `导出 PNG` buttons, which resolve `var(--*)` CSS tokens into concrete computed colors and render a crisp 2x HiDPI PNG with solid theme background—giving users a ready-to-share static image directly from the interactive diagram.

5. **Pre-Delivery Verification Checklist**
   - Every node text fits comfortably inside its `<rect>` with padding (estimate ~12–13px per CJK char, ~7px per ASCII char at `font-size="12"`).
   - No arrow lines cut straight through node text; route curves around boxes or place short pill labels on clear spans.
   - `marker-end` arrows point in the true direction of traffic/control flow; legend matches actual line styles and colors.
   - Both light and dark themes remain high-contrast (100% semantic CSS variables).
   - If the user asks for a standalone image file saved to disk (outside clicking the export button), optionally render/screenshot or note the one-click PNG/SVG export buttons inside the widget.
