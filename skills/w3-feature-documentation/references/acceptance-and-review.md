# Acceptance criteria and human review

This reference is part of the [feature documentation guide](feature-guide.md). Product owners decide the actual behavior; do not turn examples, implementation details or existing tests into product requirements without evidence of intent.

## Acceptance-criterion quality

For every owned user story use these headings:

- **Happy Path:** expected successful actor journey and its result.
- **Business Rules:** permissions, limits, invariants and domain conditions.
- **Edge & Error Cases:** relevant boundary inputs, unavailable states, failures, cancellation, retry and recovery.

If a category is not applicable, state that explicitly after assessing it. Do not fabricate rules. Every criterion has a stable `AC-US-*` ID and is one cohesive observable outcome or independently verifiable rule with a clear pass/fail interpretation. Use concise, unambiguous language and state the expected result rather than the component or implementation technique.

Split rules that can fail independently, have different owners, require different evidence, or have different verification states. Keep attributes together when they form one outcome reviewed and evidenced as a whole. For example, a duration's maximum and increment are independently verifiable rules; a record's jointly required fields may form a single cohesive outcome if reviewed together. Do not make a new story merely for an error case.

The observation surface may be a screen, API or other channel. A functional criterion should survive a visual redesign: specify that invalid input is rejected without the operation, rather than dictating a red toast or a particular button style. Layout, component, exact copy and animation belong in the appropriate design or quality scope. Functional accessibility, authorization and other observable requirements remain in the product contract when they are part of the intended outcome. System-side outcomes must be observable and reviewable at an appropriate boundary.

Example:

```markdown
### US-TASK-ORG-001: Create a task

**As** a project member<br>
**I want** to create a task<br>
**So that** my team can track work

#### Acceptance Criteria

##### Happy Path

- [ ] `AC-US-TASK-ORG-001-01` An authorized member can create a task in an accessible project.

##### Business Rules

- [ ] `AC-US-TASK-ORG-001-02` A task belongs to one project.

##### Edge & Error Cases

- [ ] `AC-US-TASK-ORG-001-03` A request without a task title is rejected without creating a task.
```

The example is illustrative, not a requirement for any product.

## Checkboxes and story states

- `[x]` means current code, observed runtime behavior or appropriate test evidence was examined and confirms implementation of that criterion. A link or marker alone is not sufficient; a checked box does not record human product acceptance.
- `[ ]` means incomplete **or** not yet verified. It does not prove the behavior is absent or that work started.
- Record unknown progress, access or evidence as **Not assessed** until examined. Do not infer progress from an unchecked box or a missing test reference.

Use the icon and label together. The module overview owns individual story status; the catalogue mirrors the state or its distribution for each feature.

| Story status   | Meaning and conditions                                                                                                                                                          |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 📝 Draft       | Behavior or acceptance criteria are still being defined; unresolved decisions are identified.                                                                                   |
| 📋 To do       | The specification is sufficiently defined and accepted for work, and implementation is known not to have started.                                                               |
| 🚧 In Progress | Implementation or verification is underway or incomplete; at least one applicable criterion is incomplete or unverified. Do not infer this status merely from an unchecked box. |
| 🧪 Validation  | Every applicable criterion has been verified as implemented; required human product review remains pending or underway.                                                         |
| ⏳ Awaiting    | A named external action, decision or dependency blocks progress or review. Record what is awaited and the prior or next state; do not imply the blocked work was accepted.      |
| ✅ Done        | Every applicable criterion is verified and the required human product review has passed for the stated scope.                                                                   |
| 🚫 Abandoned   | An authorized decision-maker chose not to pursue the story; link or record the reason and decision.                                                                             |
| 🔗 Reference   | Another linked story owns the detailed behavior, criteria and validation. Do not invent duplicate criteria or coverage.                                                         |

Draft, To do, Awaiting and Abandoned express deliberate states even if boxes remain unchecked. A defined story known to have started remains In Progress while any applicable criterion is incomplete or unverified. If progress is unknown, say so instead of guessing. A closed issue, merged PR, successful CI or checked boxes alone do not prove acceptance.

## Review lifecycle

Review intended scope and actor journey, examine current implementation evidence for each criterion, update its checkbox, then assign the story status. Record when, by whom or under which product review record, and against what story, release or behavior boundary human review passed. A partial review must identify its scope. Do not claim Done until all applicable criteria and required review are complete.

When behavior changes, identify affected criteria and previous review. Mark affected criteria unverified until current evidence is examined again, update the story status, and obtain renewed human review before claiming acceptance for changed behavior. Retain unaffected verified evidence when its scope remains valid. An editorial change neither changes implementation verification nor refreshes a behavior-review date. Distinguish an edit date, an evidence review and product acceptance.

Use the project's product decision process when a review reveals an unresolved requirement. Record the decision as pending; do not mark an unsupported assumption as accepted.
