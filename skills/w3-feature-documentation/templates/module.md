# Module name — User Stories

<!-- Template: replace example IDs, titles, and placeholders with project facts. Use a submodule only where it clarifies a functional boundary. Do not invent decisions, evidence, test results, or human acceptance. -->

**Scope:** [Describe the module's product boundary.]

**Last reviewed:** Not assessed

## Product Model and Actors

[Describe the shared product concepts, actors, permissions, and boundaries needed to understand the stories. Identify unresolved decisions. Link existing owners instead of copying their detail.]

## Lifecycle

[Describe the main journey or states in user-facing order when helpful. Omit this section if it would repeat the criteria.]

## Status Overview

| User Story                                            | Feature       | Actor   | Intended Scope | Status       |
| ----------------------------------------------------- | ------------- | ------- | -------------- | ------------ |
| [US-MODULE-SUB-001](#us-module-sub-001-feature-title) | Feature title | [Actor] | Not assessed   | Not assessed |

<!-- Add one row per story. Record a specific blocker for Awaiting and the authorized decision for Abandoned. Reference stories link to their canonical owner and do not duplicate its criteria. -->

## Test Coverage Overview

| User Story          | Main Journey    | Coverage Target                            | Gaps                                       |
| ------------------- | --------------- | ------------------------------------------ | ------------------------------------------ |
| `US-MODULE-SUB-001` | 🔎 Not assessed | ⚠️ 1/3 met · 1 insufficient · 1 unverified | `AC-US-MODULE-SUB-001-02`; 1 AC unverified |

<!-- This fictional overview matches the three example assessment rows below. Replace it with actual assessment: count each owned criterion once, list insufficient or confirmed missing IDs, and identify unverified criteria and pending decisions separately. Partial proof plus an unknown obligation is one insufficient criterion, not two. This overview is not a test-run, implementation or human-acceptance result. -->

**Proof strategy registry:** [Project proof strategies]({{proof-strategy-path}})

## Submodule: Submodule name

### FEAT-MODULE-SUB-001: Feature title

**Intended scope:** Not assessed

**Specification status:** Not assessed

#### US-MODULE-SUB-001: Feature title

**As** [an actor]<br>
**I want** [an observable capability]<br>
**So that** [a meaningful outcome]

##### Acceptance Criteria

###### Happy Path

- [ ] `AC-US-MODULE-SUB-001-01` [Describe one observable successful outcome.]

###### Business Rules

- [ ] `AC-US-MODULE-SUB-001-02` [Describe one independently verifiable business rule.]

###### Edge & Error Cases

- [ ] `AC-US-MODULE-SUB-001-03` [Describe one observable boundary, failure, or recovery outcome.]

<!-- Retain all three categories; explicitly state when a category has no applicable cases. A checkbox means implementation verification, not human acceptance. -->

##### Test Coverage

<!-- For assessed stories with defined proof boundaries, use one row per criterion, or link the canonical assessment. All types in a strategy and all strategies assigned to a criterion are cumulative. Do not invent a proof target for an unresolved draft. -->

| Acceptance Criterion      | Proof Strategy                         | Current Evidence | Status          |
| :------------------------ | :------------------------------------- | :--------------- | :-------------- |
| `AC-US-MODULE-SUB-001-01` | `PS-FRONTEND-UNIT`                     | FRONTEND-UNIT    | ✅ Met          |
| `AC-US-MODULE-SUB-001-02` | `PS-FRONTEND-UNIT` + `PS-BACKEND-UNIT` | FRONTEND-UNIT    | ⚠️ Insufficient |
| `AC-US-MODULE-SUB-001-03` | `PS-FRONTEND-E2E`                      | Not assessed     | 🔎 Unverified   |

[These fictional examples illustrate met, partially verified and unverified outcomes. Use `❌ Missing` only for a confirmed absence of proof and `📝 Pending` for an unresolved decision. Replace the fictional strategies with applicable registry IDs. List only the application and test types whose examined assertions and applicable boundaries establish proof for each criterion in `Current Evidence`, without links or annotations; list the criterion only once. Use `Not assessed` before review, `None verified` after a partial review finds no sufficient proof, or `None identified` after a sufficiently complete search and review finds none. If all required types across its strategies are established, mark the row `✅ Met`; if only some required types or strategies are established, use `⚠️ Insufficient`. Record unknowns and confirmed gaps without treating a marker as proof.]

##### Dependencies and Cross-domain Relationships

[Link related canonical stories or policies and describe the distinct outcome owned by each. Omit when not applicable.]

## Human Validation

Not assessed. [Record the reviewer, date, reviewed stories or boundary, and result only after the review takes place.]

## Related Documentation

[Link product decisions, focused rules, and other canonical owners as applicable.]

## Verified Gaps and Open Questions

[Describe confirmed gaps and their observed impact separately from unresolved product or evidence decisions. Omit a verified-gap claim when it has not been assessed.]
