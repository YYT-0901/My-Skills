# Layout & Visual Design Patterns

## 1. Visual Hierarchy & Color Semantics

Always map semantics to Antigravity theme tokens (never hardcoded hex colors):

| Meaning | Token | Line Style |
| :--- | :--- | :--- |
| Encrypted / Happy Path / Healthy | `var(--success)` | Solid 2px |
| Active Proxy / Async / Warning / Unencrypted Hop | `var(--warning)` | Animated dashed (`class="animated-dash"`) |
| Core Service / Internal Network | `var(--chart-1)` | Solid 2px or dashed boundary |
| Edge / Gateway / CDN | `var(--chart-2)` | Dashed boundary |
| External Third-Party (OIDC / LLM / Webhook) | `var(--chart-3)` | Solid or dashed curved path |
| Error / Rejection / Fallback | `var(--error)` | Dashed 1.8px |
| Auxiliary / CI-CD / Build Trigger | `var(--muted-foreground)` | Dashed 1.6px (`stroke-dasharray="4 3"`) |

## 2. Architecture & Deployment Topology Pattern

Best for system architecture, cloud deployment, proxy chains, and microservice topologies.

- **Canvas**: `viewBox="0 0 920 336"` (fits inline `<= 450px` height with toolbar + detail strip).
- **Columns (left → right)**:
  - Col 1 (`x: 14..150`): Clients / Entry Points
  - Col 2 (`x: 218..452`): Edge / Gateway / Reverse Proxy Zone
  - Col 3 (`x: 536..906`): Backend Compute + Storage Zone
- **Bottom Row (`y: 268..322`)**: CI/CD Repositories & External Third-Party Services.
- **Boundary Zones**: dashed `<rect rx="12" fill="var(--card)">` with top-left header text; inner service cards use `fill="var(--background)"` for crisp layered contrast.

## 3. Flowchart & State Machine Pattern

Best for business workflows, approval states, auth handshakes, and request lifecycles.

- **Canvas**: `viewBox="0 0 900 320"` (horizontal 4–5 step pipeline) or `viewBox="0 0 860 360"` (2-lane swimlane).
- **Node Shapes**:
  - **Start / End**: pill `<rect rx="20">`
  - **Process Step**: rounded `<rect rx="8">`
  - **Decision**: diamond `<polygon points="cx,y1 x2,cy cx,y2 x1,cy" />` (keep label <= 4–6 CJK chars inside, put `是/否` on outgoing branches)
- **Perspective Tabs for Flowcharts**:
  - `全部流程` (`all`)
  - `正常主路径` (`happy`)
  - `异常/重试分支` (`error`)
- Use `.animated-dash` on the primary active flow (or the currently selected branch) so the eye immediately reads direction of execution.

## 4. Typography & Anti-Overlap Rules

- Minimum font size: **`12px`** everywhere (both HTML and SVG `<text>`). Titles: `13px` bold; subtitles/labels: `12px`.
- Box sizing budget at `font-size="12"`:
  - Width >= `CJK_chars * 13 + ASCII_chars * 7.5 + 24`
  - Height >= `lines * 20 + 24`
- When placing a label over a line crossing a gap, add a subtle backdrop pill (`<rect rx="6" fill="var(--card)" stroke="...">`) behind the label so lines never strike through text.
- Hide cluttering secondary curves in `all` mode when they overlap main nodes, and reveal them in their dedicated perspective tab.
