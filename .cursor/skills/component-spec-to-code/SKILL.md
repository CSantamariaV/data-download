---
name: component-spec-to-code
description: Translates a design spec, Figma annotation, or written component description into a UDS-compliant React component. Use when the user describes a UI component to build, pastes a component spec, mentions "implement this design", "build this component", or provides a list of visual elements to compose into a component.
---

# Component Spec to Code

Translate a design spec into a production-ready React component using UDS primitives, tokens, and accessibility requirements.

## Process

1. **Parse the spec** — identify all visual elements, layout structure, interactive states, and content types
2. **Map to UDS** — select the appropriate UDS component for each element (never build custom primitives)
3. **Apply tokens** — use UDS color, spacing, and typography tokens (never hardcode values)
4. **Add a11y** — implement ARIA attributes, keyboard handlers, and semantic HTML per WCAG 2.2 AA
5. **Output the component** — clean, typed React component ready to use

## UDS Component Mapping

| Design element | UDS component |
|---|---|
| Container / wrapper | `Box` |
| Horizontal layout | `HStack` |
| Vertical layout | `VStack` |
| Text / heading / label | `Text` |
| Primary/secondary action | `Button` |
| Icon-only action | `IconButton` |
| Navigation link | `Link` |
| Visual divider | `Divider` |
| Text input | `Input` |
| Checkbox | `Checkbox` |
| Toggle | `Switch` |
| Radio | `Radio` |
| Tag / filter | `Chip` |
| Count indicator | `Badge` |
| User image | `Avatar` |
| Overflow actions | `Menu` |
| Contextual info | `Popover` |
| Hover hint | `Tooltip` |
| Notification | `Toast` |
| Mobile overlay | `BottomSheet` |

## Token Usage

- Colors: always `background/*`, `foreground/*`, `line/*`, `shadow/*`, or semantic aliases (`primary`, `secondary`, `accent`, `brand`, `info`, `alert`, `positive`, `warning`, `always/black`, `always/white`)
- Never use hex values, raw CSS color names, or Tailwind color classes

## A11y Requirements

- Semantic HTML first — use native elements before ARIA
- Every interactive element needs a visible label or `aria-label`
- Icon-only buttons require `aria-label`
- Decorative SVGs get `aria-hidden="true"`
- ARIA state attributes (`aria-expanded`, `aria-checked`, `aria-selected`) must update dynamically
- Follow keyboard interaction patterns from `a11y-config` user rule

## When UDS Has No Equivalent

Flag it explicitly:
```
// UDS doesn't have an X component.
// Building custom using UDS tokens and primitives.
```
Then build using only UDS foundations (Box, HStack, VStack, Text, tokens).

## Output Format

```tsx
import { Box, HStack, Text, Button } from '@uds/react';

interface ComponentNameProps {
  // typed props
}

export function ComponentName({ ...props }: ComponentNameProps) {
  return (
    // UDS-compliant JSX
  );
}
```

Always export as a named function component. Include prop types. No inline styles.
