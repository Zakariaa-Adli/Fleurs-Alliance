# Installed skills — Lorist project

Skills are plain Markdown/reference files copied from their public repositories.
No install scripts were executed. Each source is pinned to the commit below.

Installed with a safe manual copy (not `npx skills add`), reviewed before use.

| Skill | Source repo | Commit | Notes |
| --- | --- | --- | --- |
| `frontend-design` | `anthropics/skills` | `c82f95b` | Frontend design and art direction (Anthropic; per-skill LICENSE.txt included) |
| `webapp-testing` | `anthropics/skills` | `c82f95b` | Browser testing workflow (Anthropic; per-skill LICENSE.txt included) |
| `web-design-guidelines` | `vercel-labs/agent-skills` | `18e8440` | Web Interface Guidelines review (Vercel official) |
| `antislop` | `muris11/anti-ai-slop` | `5768372` | Anti-AI-slop core filter (MIT) |
| `antislop-copywriting` | `muris11/anti-ai-slop` | `5768372` | Anti-slop copy rules (MIT) |
| `antislop-layoutmobile` | `muris11/anti-ai-slop` | `5768372` | Anti-slop mobile layout rules (MIT) |
| `better-interface` | `jakubkrehel/skills` | `f8457b0` | Interface review across UX domains (MIT) |
| `better-accessibility` | `jakubkrehel/skills` | `f8457b0` | Accessibility checks (MIT) |
| `better-layout` | `jakubkrehel/skills` | `f8457b0` | Layout and spacing checks (MIT) |
| `better-writing` | `jakubkrehel/skills` | `f8457b0` | Interface copy checks (MIT) |
| `better-typography` | `jakubkrehel/skills` | `f8457b0` | Typography checks (MIT) |
| `better-colors` | `jakubkrehel/skills` | `f8457b0` | Color system and contrast checks (MIT) |
| `better-ui` | `jakubkrehel/skills` | `f8457b0` | Surface, icon and polish checks (MIT) |
| `better-motion` | `jakubkrehel/skills` | `f8457b0` | Motion values and recipes (MIT) |
| `brand-visual-language` | `dembrandt/dembrandt-skills` | `b58e530` | Brand visual language: shape, type, color (MIT, LICENSE copied) |
| `animate` | `emilkowalski/skills` | `2f93ed7` | Motion decisions and implementation (MIT, LICENSE copied) |
| `figma-design-to-code` | `figma/mcp-server-guide` | `e148867` | Figma design-to-code workflow (official Figma). Requires Figma MCP, which is not connected here; used as reference only. |

## Notes
- `figma-design-to-code` needs the Figma MCP server. No Figma integration is connected in this environment, so it is kept as reference for the design handoff.
- `antislop` mentions an optional first-run wizard to fetch companion skills. That wizard was NOT run. The needed companion skills (`antislop-copywriting`, `antislop-layoutmobile`) were installed directly from the same repo.
- Motion: `better-motion` gives review values and recipes; `animate` gives the build-from-scratch motion decisions.
- The Lorist stack is static HTML/CSS/JS. No skill requires changing the stack.
