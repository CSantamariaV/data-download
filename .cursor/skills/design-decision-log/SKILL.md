---
name: design-decision-log
description: Formats a design decision into a structured decision record (ADR-style) suitable for committing to a repo, pasting into Confluence, Notion, or sharing with stakeholders. Use when the user explains a design choice, says "log this decision", "document why I chose X", "write up this tradeoff", or "create a decision record".
---

# Design Decision Log

Turn a verbal or written design rationale into a structured, referenceable decision record.

## Process

1. Extract: the decision made, the context/problem it solves, alternatives considered, and the reasoning
2. Ask for any missing pieces before writing (context, alternatives, or consequences)
3. Format using the template below
4. Suggest a filename slug based on the decision title

## Output Format

```markdown
# DDR-[NNN]: [Short Decision Title]
**Status:** [Proposed | Accepted | Deprecated | Superseded by DDR-NNN]  
**Date:** [date]  
**Deciders:** [designer, PM, eng lead — whoever was involved]  
**Ticket:** [link if available]

---

## Context

[What problem or situation prompted this decision? What constraints existed?
1-3 sentences. No solution language yet.]

---

## Decision

[State the decision clearly and directly in one sentence.]

> We will use [X] for [Y] because [Z].

---

## Alternatives Considered

| Option | Pros | Cons | Why rejected |
|---|---|---|---|
| [Option A — chosen] | [pros] | [cons] | — (selected) |
| [Option B] | [pros] | [cons] | [reason] |
| [Option C] | [pros] | [cons] | [reason] |

---

## Consequences

**Positive:**
- [Expected benefit]

**Negative / Trade-offs:**
- [Known downside or constraint introduced]

**Neutral:**
- [Side effects that are neither good nor bad]

---

## References
- [Figma link, research doc, Slack thread, ticket, etc.]
```

## Filename Convention

Suggest a filename in this format: `ddr-NNN-short-kebab-case-title.md`

Example: `ddr-012-bottom-sheet-over-modal-mobile.md`

## Tone

- Factual and neutral — this is a record, not a pitch
- Past or present tense for context; future tense for consequences
- Avoid "I felt" or "we thought" — use "the team determined" or simply state the conclusion

## When Information Is Missing

If the user's explanation is missing context, alternatives, or consequences, ask specifically:
- "What alternatives did you consider before choosing this?"
- "What trade-offs or downsides does this introduce?"
- "What was the constraint or problem driving this decision?"
