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

| User Story          | Main Journey    | Coverage Target | Gaps         |
| ------------------- | --------------- | --------------- | ------------ |
| `US-MODULE-SUB-001` | 🔎 Not assessed | 🔎 Not assessed | Not assessed |

<!-- Describe verified gaps separately from unknown evidence. This overview is not a test-run result. -->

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

<!-- For assessed stories with defined proof boundaries, use one row per criterion and strategy, or link the canonical assessment. All types in a strategy and all strategies assigned to a criterion are cumulative. Do not invent a proof target for an unresolved draft. -->

| Acceptance Criterion      | Proof Strategy        | Current Evidence                      | Status        |
| ------------------------- | --------------------- | ------------------------------------- | ------------- |
| `AC-US-MODULE-SUB-001-01` | `PS-BACKEND-UNIT-E2E` | UNIT: Not assessed; E2E: Not assessed | 🔎 Unverified |
| `AC-US-MODULE-SUB-001-01` | `PS-FRONTEND-E2E`     | E2E: Not assessed                     | 🔎 Unverified |
| `AC-US-MODULE-SUB-001-02` | `PS-BACKEND-UNIT`     | UNIT: Not assessed                    | 🔎 Unverified |
| `AC-US-MODULE-SUB-001-03` | `PS-FRONTEND-E2E`     | E2E: Not assessed                     | 🔎 Unverified |

Proof boundaries and rationale:

- `AC-US-MODULE-SUB-001-01` / `PS-BACKEND-UNIT-E2E`: [Name the backend outcome and required real boundary.]
- `AC-US-MODULE-SUB-001-01` / `PS-FRONTEND-E2E`: [Name the client outcome and any mocked boundary.]
- `AC-US-MODULE-SUB-001-02` / `PS-BACKEND-UNIT`: [Name the independently verified backend rule.]
- `AC-US-MODULE-SUB-001-03` / `PS-FRONTEND-E2E`: [Name the client failure outcome and its boundary.]

[Replace the fictional strategies with applicable registry IDs. List examined evidence separately by required test type and link representative tests; record unknowns and confirmed gaps without treating a file path or marker as proof. Link execution results separately when available.]

##### Dependencies and Cross-domain Relationships

[Link related canonical stories or policies and describe the distinct outcome owned by each. Omit when not applicable.]

## Human Validation

Not assessed. [Record the reviewer, date, reviewed stories or boundary, and result only after the review takes place.]

## Related Documentation

[Link product decisions, focused rules, and other canonical owners as applicable.]

## Verified Gaps and Open Questions

[Describe confirmed gaps and their observed impact separately from unresolved product or evidence decisions. Omit a verified-gap claim when it has not been assessed.]
