---
name: component-variants-scaffold
description: Scaffolds all visual and interactive variants for a base UDS component — including size, state, and theme variations with proper ARIA state attributes and UDS tokens for each. Use when the user says "generate variants", "scaffold all states", "create all component states", "add size variants", or "show me all the states for this component".
---

# Component Variants Scaffold

Given a base component, generate all expected variants with correct UDS tokens and ARIA attributes.

## Standard Variant Dimensions

Evaluate which of these apply to the component and generate each relevant combination:

### Visual States
| State | CSS class / prop | ARIA attribute |
|---|---|---|
| Default | — | — |
| Hover | `:hover` | — |
| Focus | `:focus-visible` | — |
| Active | `:active` | `aria-pressed="true"` (toggle buttons only) |
| Disabled | `disabled` prop | `aria-disabled="true"` |
| Loading | `isLoading` prop | `aria-busy="true"`, `role="status"` on spinner |
| Error | `isInvalid` prop | `aria-invalid="true"`, `aria-describedby` → error message |
| Success | `isSuccess` prop | — |
| Selected | `isSelected` prop | `aria-selected="true"` |
| Expanded | `isExpanded` prop | `aria-expanded="true"` |
| Checked | `isChecked` prop | `aria-checked="true"` |

### Size Variants
Scaffold `sm`, `md` (default), and `lg` unless the component has a different scale.

### Theme / Appearance Variants
Common: `solid`, `outline`, `ghost`, `subtle` — scaffold whichever apply to the component type.

### Content Variants
- Short label vs. long label (test text overflow)
- With icon + label
- Icon only (requires `aria-label`)
- No content / empty state

## Process

1. Identify the base component and its UDS equivalent
2. List all applicable variant dimensions for this component type
3. Generate a typed props interface covering all variants
4. Produce a component with explicit handling for each state
5. Output a usage/storybook-style example block for each variant

## Output Format

```tsx
// Types
interface ComponentProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'solid' | 'outline' | 'ghost';
  isDisabled?: boolean;
  isLoading?: boolean;
  isError?: boolean;
  // ... other state props
}

// Component with variant handling
export function Component({ size = 'md', variant = 'solid', isDisabled, isLoading, ...props }: ComponentProps) {
  return (
    <UDSComponent
      aria-disabled={isDisabled}
      aria-busy={isLoading}
      // ...
    />
  );
}

// Variant examples
// Default
<Component />

// States
<Component isDisabled />
<Component isLoading />
<Component isError />

// Sizes
<Component size="sm" />
<Component size="lg" />

// Appearances
<Component variant="outline" />
<Component variant="ghost" />
```

## Token Rules Per State

| State | Color token guidance |
|---|---|
| Default | Base `background/*` and `foreground/*` tokens |
| Hover | Slightly elevated surface token — use UDS hover token if available |
| Disabled | `foreground/disabled`, `background/disabled` — never adjust opacity manually |
| Error | `alert` semantic token for border/text |
| Success | `positive` semantic token |
| Focus | 2px ring using `primary` or `always/black`, 3:1 contrast |

Never hardcode colors for any state. If a UDS state token doesn't exist, flag it.
