---
name: a11y-design-review
description: Performs a structured WCAG 2.2 AA accessibility audit on a component, screen, or design. Produces a shareable design review report with severity-rated findings and remediation recommendations. Use when the user asks for an "a11y review", "accessibility audit", "WCAG check", or says "check this for accessibility".
---

# A11y Design Review

Audit a component or screen against WCAG 2.2 AA and produce a structured, shareable report.

## Audit Scope

Review the following criteria in order:

1. **Color & contrast** — text (4.5:1), large text (3:1), UI components (3:1), no color-only information
2. **Keyboard accessibility** — all interactive elements reachable via Tab, logical focus order, no keyboard traps
3. **Focus indicators** — visible on all interactive elements, 3:1 contrast, min 2px thickness
4. **Page structure** — single `<h1>`, no skipped heading levels, semantic landmarks, single `<main>`, `lang` on `<html>`
5. **Forms & inputs** — visible persistent labels, grouped inputs, specific error messages, `aria-invalid` + `aria-describedby`
6. **Buttons & links** — `<button>` for actions, `<a>` for navigation, icon-only buttons have `aria-label`
7. **ARIA** — correct roles, dynamic state updates, no `aria-hidden` on focusable elements
8. **Dynamic content** — live regions in DOM at load, loading states labeled, status messages use `role="status"` or `role="alert"`
9. **Motion** — `prefers-reduced-motion` respected, no flashing >3/sec
10. **Mobile** — min 24×24px touch targets (44×44px recommended), 8px spacing between targets

## Output Format

Produce a report using this exact structure:

```markdown
# Accessibility Review: [Component/Screen Name]
**Standard:** WCAG 2.2 AA  
**Date:** [date]

---

## Summary
[1-2 sentence overview of overall accessibility posture]

**Findings:** [N] Critical · [N] Major · [N] Minor · [N] Passed

---

## Findings

### 🔴 Critical — [Short title]
**WCAG:** [criterion number + name]  
**Issue:** [What the problem is]  
**Current:** [What the design/code specifies]  
**Required:** [What WCAG requires]  
**Fix:** [Specific, actionable recommendation]

### 🟡 Major — [Short title]
[same structure]

### 🟢 Minor — [Short title]
[same structure]

---

## Passed Checks
- ✅ [criterion] — [brief note]

---

## Recommended Next Steps
1. [Highest-priority fix]
2. [Second-priority fix]
```

## Severity Definitions

| Level | When to use |
|---|---|
| 🔴 Critical | Blocks access entirely for some users; must fix before shipping |
| 🟡 Major | Significantly degrades experience; fix before shipping |
| 🟢 Minor | Low impact; fix when convenient |

## Mode Behavior

- **Default (Prototype mode):** Document all issues. Do NOT modify the design or code to fix them.
- **Production mode (when explicitly requested):** Apply fixes and document every change made.

## Design Fidelity Rule

Never alter colors, typography, spacing, or layout to "fix" accessibility. If a design token fails contrast, flag it — do not substitute a different token.
