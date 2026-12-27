---
name: w3-feature-documentation
description: Create, review, or maintain a product feature catalogue, user stories, and acceptance criteria grounded in project decisions and evidence. Use for intended capabilities, scope, status, coverage, and human review; not for implementation-only tasks.
---

# Feature documentation

Document observable product capabilities independently of implementation. This skill owns the shared documentation method; the project owns product decisions, domain rules, evidence, and local tools. Follow repository instructions and the user's scope, and do not invent requirements or acceptance. Existing documentation requires an authorized migration; do not overwrite it or rename identifiers merely to match a template.

For repository-wide documentation setup, use `w3-documentation-management` if available. This skill remains independently usable for product documentation.

1. Inspect relevant project instructions, existing ownership, product vision, decisions, scope, and open questions. Distinguish accepted decisions from proposals and unknowns. Ask when a missing product decision prevents a meaningful specification; otherwise record it as unresolved.
2. Apply the shared [feature guide](references/feature-guide.md), [acceptance and review contract](references/acceptance-and-review.md), and [evidence and traceability guide](references/evidence-and-traceability.md). Use the bundled [catalogue](templates/feature-catalogue.md) and [module](templates/module.md) templates when useful. Project-specific conventions supplement the method without duplicating it or supplying product facts.
3. Identify functional modules, optional submodules, distinct observable features, actors, stories, and acceptance criteria. Document planned and implemented capabilities, and separate intended scope, specification, actual access, implementation, coverage, execution, and human acceptance. Mark unknowns explicitly.
4. Give features, stories, and criteria stable identifiers reflecting the functional structure. When a feature gains a second story, rename the existing story and its criteria as described in the guide. For any authorized ID change, check collisions and update known derived IDs, catalogue entries, links, anchors, tests, and other consumers; report references that could not be verified. Preserve requirements and unmigrated criteria.
5. Keep one canonical owner for each story, criterion, and status; summarize in the catalogue and link related domains rather than duplicating the product contract. Structure each owned story's criteria under Happy Path, Business Rules, and Edge & Error Cases. A reference story links its owner and does not invent criteria or coverage.
6. Examine relevant current evidence and representative assertions before recording implementation or coverage. Summarize coverage per story, link detailed evidence where appropriate, and distinguish missing traceability, confirmed gaps, insufficient proof, unknowns, and the latest test run. Follow the documented status transitions; human validation is required for Done. Reassess affected evidence and product review after behavior changes.
7. Check consistency, identifiers, links, and applicable documentation checks. Report changes, unresolved decisions, evidence actually inspected, and checks performed. Do not create issues, commit, or publish unless authorized by the request or repository instructions.

If using this skill reveals a concrete, reusable improvement to its own instructions, use `w3-skill-improvement` if available to propose it in the W3 Frame skills repository. If that skill is not installed, mention the idea to the user. Continue the original task and do not invent improvements just to create an issue.
