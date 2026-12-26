---
name: critical-review
description: Have finished Dragon Isles work tried by an independent critic before approval. Use after larger work such as a plan, a tool, a set of documents, a batch of dragons or a new system, or when the owner asks for a second opinion.
metadata:
  status: recommended
  area: quality
  triggers: "vurder, gjennomgang, kritisk, kvalitetssikr, revisjon, sjekk arbeidet, se over, se gjennom, audit, review, critic"
  docs: ""
  norsk: "La en uavhengig kritiker prøve å felle arbeidet før godkjenning."
  evidence: "The review of the foundation found 13 weaknesses that 7 green tests had missed. One tool would have deleted the owner's approvals. Used as written the same evening it found 15 more, 4 of them serious."
  limits: "Costs about 230 000 tokens for a large review. Not worth it for a small change."
  evaluated: "2026-12-25"
---

# A critic who did not make it

Use another agent or AI that has not seen the work being made. A small change needs a focused independent check of the exact revision. Use the full review below for larger changes. The one who made it writes the order but does not suggest the answer.

## The order

Give the critic these, and nothing about how good you think it is:

1. The folder or branch, and the owner's original order as the yardstick.
2. Read-only access, and a scratch folder. No paid tools.
3. **Claims:** pick at least 25 facts and numbers, and check them against code or by running. Is anything marked as decided by the owner that he has not said?
4. **Missing:** what did the order ask for that was silently dropped?
5. **Break it:** run the tools with wrong input. Take out one rule at a time and see whether a test fails.
6. **Reasoning:** does the evidence prove what the text says? What breaks at 1000 dragons?
7. **Private:** does anything public reveal private notes, names or addresses?
8. Findings ranked by severity, each with file, a concrete case, whether it was run or only read, and the smallest fix. Then what the critic tried to break and could not.

## Afterwards

- Check the serious findings yourself before you fix them. A critic can be wrong.
- Give every fixed fault a test that failed before the fix.
- Tell the owner what was found, what was fixed and what remains. Never only that a review was done.
- A fault that could come back becomes a line in `production/knowledge/lessons.json`.
