---
name: design-handoff-notes
description: Generates structured developer handoff notes for a UI component or screen. Documents UDS components used, token values, interaction states, keyboard behaviors, and edge cases. Use when the user says "write handoff notes", "create dev specs", "document this component for developers", or "prepare this for handoff".
---

# Design Handoff Notes

Generate consistent, developer-ready handoff documentation for a component or screen.

## Process

1. Identify all visual elements and map them to UDS components
2. Extract token values for colors, spacing, and typography
3. List all interaction and visual states
4. Document keyboard behaviors
5. Call out edge cases, empty states, and loading states
6. Flag any open questions or decisions needed

## Output Format

```markdown
# Handoff: [Component/Screen Name]
**Status:** [Ready for dev / In review / Draft]  
**Designer:** [name]  
**Date:** [date]  
**Ticket:** [link if available]

---

## Overview
[1-2 sentences describing the component's purpose and where it appears]

---

## UDS Components Used

| Element | UDS Component | Notes |
|---|---|---|
| [element] | [UDSComponent] | [any special config] |

---

## Token Reference

### Colors
| Usage | Token |
|---|---|
| [background] | `background/[token]` |
| [text] | `foreground/[token]` |
| [border] | `line/[token]` |

### Spacing
| Usage | Token |
|---|---|
| [padding] | `[token]` |
| [gap] | `[token]` |

### Typography
| Usage | UDS Text variant |
|---|---|
| [heading] | `[variant]` |
| [body] | `[variant]` |

---

## States

| State | Visual change | ARIA change |
|---|---|---|
| Default | — | — |
| Hover | [description] | — |
| Focus | [focus ring spec] | — |
| Active/Pressed | [description] | `aria-pressed="true"` |
| Disabled | [description] | `aria-disabled="true"` |
| Loading | [description] | `role="status"` |
| Error | [description] | `aria-invalid="true"` |
| Empty | [description] | — |

_(Remove rows that don't apply)_

---

## Keyboard Interactions

| Key | Action |
|---|---|
| Tab | Move focus to next element |
| [key] | [action] |

---

## Content & Edge Cases

- **Max content length:** [e.g. title truncates at 2 lines]
- **Min content:** [e.g. requires at least 1 item]
- **Empty state:** [description or "see empty state design"]
- **Loading state:** [description]
- **Error state:** [description]

---

## Accessibility Notes

- [Any specific a11y implementation notes for developers]
- [e.g. "The modal must trap focus and return it to the trigger on close"]

---

## Open Questions

- [ ] [Question or decision needed before dev starts]

---

## Assets & Links

- Figma: [link]
- Design tokens: [link if applicable]
```

## Usage Notes

- Remove any section that has no relevant content — don't leave empty tables
- Mark truly unknown values as `TBD` rather than omitting them
- If the component has multiple variants, create one handoff doc per variant or add a Variants section
