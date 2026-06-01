---
name: design-token-audit
description: Audits a design, component, or codebase for token compliance. Cross-references color, spacing, and typography values against UDS tokens and flags hardcoded values, incorrect tokens, or deviations from the design system. Use when the user says "audit tokens", "check token usage", "does this match UDS", "find hardcoded colors", or "review token compliance".
---

# Design Token Audit

Audit a component, screen, or codebase for UDS token compliance. Flag deviations without modifying the design.

## What to Audit

### Colors
Flag any of the following as non-compliant:
- Hardcoded hex values (e.g. `#1A2B3C`)
- Raw CSS color names (e.g. `blue`, `red`)
- Tailwind color classes (e.g. `text-blue-500`, `bg-gray-100`)
- Non-UDS custom properties (e.g. `var(--custom-color)`)

Compliant pattern: UDS token aliases (`primary`, `secondary`, `accent`, `brand`, `info`, `alert`, `positive`, `warning`, `always/black`, `always/white`) or semantic categories (`background/*`, `foreground/*`, `line/*`, `shadow/*`)

### Typography
Flag:
- Hardcoded font sizes, weights, or line heights
- Custom font stacks not from UDS
- Raw CSS typography properties outside the UDS Text component

Compliant pattern: `Text` component with UDS type scale variants only

### Spacing
Flag:
- Arbitrary `margin` or `padding` values not from the UDS spacing scale
- Magic numbers in layout (e.g. `gap: 13px`)

Compliant pattern: UDS spacing tokens used via Box, HStack, VStack props

## Output Format

```markdown
# Token Audit: [Component/File Name]
**Date:** [date]

---

## Summary
**Violations:** [N] Critical · [N] Warnings · [N] Passed

---

## Violations

### 🔴 [element or line reference] — Hardcoded [color/spacing/type]
**Found:** `[the actual value]`  
**Expected:** `[the correct UDS token]`  
**Location:** [file path : line number, or Figma layer name]

### 🟡 [element] — Non-standard token
**Found:** `[value]`  
**Expected:** `[UDS equivalent]`  
**Location:** [location]

---

## Passed
- ✅ [element] — uses `[token]` correctly

---

## Recommendations
1. Replace all hardcoded colors with UDS semantic tokens
2. [Specific next steps]
```

## Severity

| Level | When |
|---|---|
| 🔴 Critical | Hardcoded value with no token equivalent used; will break theming |
| 🟡 Warning | Wrong token used but visually similar; may cause inconsistency |
| ✅ Pass | Correct UDS token applied |

## Design Token Protection Rule

Never suggest substituting one token for another to "fix" contrast or visual issues. If no compliant token exists, flag it and recommend raising it with the UDS team. Do NOT modify token values.
