---
name: push-to-figma
description: Translates a working Cursor prototype or component into a fully spec'd Figma design using UDS as the source of truth. Builds screens and components with real design system components, tokens, and variables. Custom components are built from UDS primitives only when no UDS equivalent exists. Use when the user says "push to figma", "create figma spec", "generate figma designs", "spec this out in figma", "build this in figma", "take this to figma", or "push this to figma".
---

# Push to Figma

Translate working code into a fully spec'd Figma file. UDS is the single source of truth — use its components, tokens, and variables in Figma. Never hardcode values. Never recreate a UDS component.

---

## Prerequisites

Before any `use_figma` call, MUST read the `figma-use` skill:
`/Users/msandoval/.cursor/plugins/cache/cursor-public/figma/d8bcb41b17ae473b3a830129bcd451ee1911e512/skills/figma-use/SKILL.md`

---

## Workflow

### Step 1 — Scope the work
- Is this a full page/screen or a single component?
- Does a Figma file already exist? Ask for the URL. If not, a new file will be created.
- Is this a first-time capture or a spec update?

### Step 2 — Audit UDS for existing components

Call UDS MCP tools in order:
1. `list_uds_components_with_examples` — full component inventory
2. `get_component_documentation_examples` — for components you plan to use
3. `get_components_type_definition` — props and variants
4. `search_design_system` — locate matching components in the Figma UDS library

**Rule**: UDS component exists → import via `importComponentByKeyAsync` / `importComponentSetByKeyAsync`. Never recreate it.

### Step 3 — Identify and handle UDS gaps

For any UI element with no UDS equivalent:
- Announce it: _"UDS doesn't have [X]. Building custom using UDS tokens and primitives."_
- Build using ONLY:
  - UDS color palette tokens (no hex)
  - UDS spacing tokens for padding/gaps
  - `Box`, `HStack`, `VStack` structures
  - UDS `Icon` component for icons
  - UDS `Text` patterns for labels
- Result must look indistinguishable from an official UDS component
- Log the gap in the session summary for the user to raise with the UDS team

### Step 4 — Choose the right Figma approach

**First-time page capture** (quick stakeholder preview):
- Use `generate_figma_design` to capture the running dev server
- Dev server must be running first

**Programmatic spec** (preferred — fully spec'd, token-bound):
- Load `figma-use` skill before EVERY `use_figma` call
- Use `figma-generate-design` skill for full screen assembly
- Build section by section — never the entire screen in one call
- Use `get_variable_defs` before creating new variables

### Step 5 — Apply tokens and variables in Figma

| Property | Apply as |
|---|---|
| Colors | UDS color variables (never raw hex fills) |
| Typography | UDS text styles or typography variables |
| Spacing | UDS spacing tokens via auto-layout gaps/padding |
| Shadows | UDS shadow tokens |
| Icons | UDS Icon component / Figma icon library |

### Step 6 — Accessibility annotations

Per `a11y-config` rule:
- Flag contrast issues in layer names or Figma annotations — do NOT modify the design
- Document interactive states: default, hover, focus, disabled, error
- Note keyboard navigation order for interactive flows

---

## Session Summary

At the end of every push-to-figma session, report:

| | Item |
|---|---|
| ✅ | UDS components used (names) |
| ⚠️ | Custom components built (UDS tokens used) |
| 🚩 | UDS gaps to raise with the design system team |
| 🔗 | Figma file URL |

---

## Rules

- Never hardcode hex colors, font sizes, or spacing values in Figma
- Never use non-UDS Figma components
- Always load `figma-use` skill before every `use_figma` call
- Always check UDS before building anything custom
- Build section by section — not the full screen at once
- Decorative SVGs → `aria-hidden="true"` annotation in spec
