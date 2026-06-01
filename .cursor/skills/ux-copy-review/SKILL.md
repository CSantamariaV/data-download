---
name: ux-copy-review
description: Reviews UI microcopy — button labels, error messages, tooltips, empty states, modal titles, onboarding text — for clarity, plain language, and accessibility. Flags passive voice, jargon, vague CTAs, and ambiguous labels. Provides rewrite suggestions. Use when the user says "review this copy", "check this label", "is this message clear", "review microcopy", or "improve this empty state".
---

# UX Copy Review

Review UI copy for clarity, plain language, and accessibility. Flag issues and suggest rewrites.

## Review Criteria

### Clarity
- Does the copy tell the user exactly what will happen?
- Is the action or outcome unambiguous?
- Can it be understood in under 3 seconds?

### Plain Language
- Words under 3 syllables where possible
- Active voice preferred over passive
- No jargon, acronyms, or internal terminology visible to end users
- Sentences under 20 words

### Button & CTA Labels
- Verb-first: "Save changes" not "Changes saved" or "OK"
- Specific: "Delete account" not "Confirm" or "Proceed"
- Describes the outcome, not the action mechanics

### Error Messages
- Say what went wrong in plain terms
- Say what the user can do to fix it
- Never blame the user ("You entered an invalid email" → "This email isn't valid")
- No error codes visible to end users unless also explained

### Empty States
- Explain why it's empty
- Tell the user what to do next
- Include a CTA if there's an action available

### Tooltips & Helper Text
- Short — 1-2 sentences max
- Answers "why" or "what is this for", not just restates the label
- Avoid "Click here to..."

### Modal & Dialog Titles
- Noun phrase or question — not a verb ("Unsaved changes?" not "Warning")
- Matches the primary action button

### Onboarding & Instructional Text
- Progressive — don't front-load all information
- Actionable — tells the user the next concrete step
- Skippable — users who don't need it should be able to move past it

## Output Format

```markdown
# Copy Review: [Screen / Component]
**Date:** [date]

---

## Findings

### 🔴 [Element] — [Issue type]
**Original:** "[original text]"  
**Issue:** [What's wrong and why]  
**Suggested rewrite:** "[improved version]"

### 🟡 [Element] — [Issue type]
**Original:** "[original text]"  
**Issue:** [What's wrong]  
**Suggested rewrite:** "[improved version]"

---

## Approved ✅
- "[copy]" — clear, plain, action-oriented

---

## Notes
[Any broader observations about tone, consistency, or patterns]
```

## Severity

| Level | When |
|---|---|
| 🔴 Critical | Confusing, misleading, or inaccessible — will cause user error |
| 🟡 Suggestion | Could be clearer or more consistent |
| ✅ Approved | Meets plain language and clarity standards |

## Tone Calibration

If the user provides a voice/tone guide or product brand context, apply it. Otherwise default to: **clear, direct, friendly, professional** — no corporate jargon, no exclamation points in error states.
