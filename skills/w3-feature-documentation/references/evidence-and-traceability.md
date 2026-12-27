# Evidence and traceability

This reference is part of the [feature documentation guide](feature-guide.md). A product contract, implementation verification, intended test coverage, the latest test run and human acceptance are distinct facts. Choose evidence according to the rule, responsible boundary and failure risk, then report what was actually examined.

## Proof strategy and ownership

Each acceptance criterion owns the proof strategies needed to establish its independently verifiable outcome. An assessable criterion must have at least one applicable registered strategy; an empty strategy set never counts as covered. When its proof boundary is undecided, record the missing decision and leave the coverage unassessed. A user story summarizes the strategies and coverage of its owned criteria; do not add a separate story-level proof obligation or apply every strategy in a story to every criterion. If a project distinguishes use cases from user stories, link the relevant stories and criteria without treating those concepts as interchangeable. Select proof from actual ownership, risk and material boundaries, not merely from the technologies present in a journey.

Name each strategy `PS-<APP>-<TYPE>[-<TYPE>...]`, using uppercase alphanumeric tokens separated by hyphens. `<APP>` identifies the responsible application or domain, such as `BACKEND`, `FRONTEND`, `DASHBOARD` or `CONTRACT`; it does not describe where the test file is stored. Use a single token such as `BACKOFFICE` for an application whose name has multiple words. `<TYPE>` names a required test type, such as `UNIT`, `INTEGRATION`, `BROWSER` or `E2E`. Projects may define other unambiguous application and type tokens in their registry; do not assume that every project has a frontend, backend or a particular framework. Use a consistent ordering of test-type tokens within the project and never repeat a token within one ID.

For example, `PS-BACKEND-UNIT-E2E` requires both a backend unit test and an end-to-end test proving the declared backend obligation; `PS-FRONTEND-E2E` requires end-to-end proof for the frontend obligation. All types in one strategy are cumulative. An acceptance criterion may require several strategies, and all strategies assigned to that criterion are cumulative too. A single test may support several criteria or strategies only when its examined assertions and boundaries actually prove each obligation; a marker alone does not establish this.

`E2E` identifies a test type, not a guarantee that every system boundary is real. State the actual boundary and any mocked or stubbed dependency for each criterion and strategy. A mocked path cannot prove a hand-off that requires a real dependency. A unit-test pair does not prove integration. Do not require E2E for every criterion or project: select the types necessary to prove the relevant outcome and failure risk. Link a test's evidence to each required type it genuinely establishes; do not count a single test as multiple test types merely because it traverses several components.

## Strategy registry and criterion assessment

Discover or maintain one canonical project registry listing each application's allowed test-type tokens and their meanings, together with the rule and canonical ordering used to compose strategy IDs. Each combination is determined by this vocabulary; do not require a separate registry row for every ID. Follow the [project proof registry workflow](proof-registry.md) before creating or changing definitions. Use [`templates/proof-strategies.md`](../templates/proof-strategies.md) as a starting point. A registry records the project's proof vocabulary and composition rule; it is project data, not a copied W3 guide. Do not define the same ID differently in different feature documents. Record per-criterion boundaries and rationale alongside the chosen strategy, since the same strategy ID can apply to different outcomes and boundaries. Each use must remain independently assessable. If the same criterion and strategy require multiple independently failing boundaries, list and assess each obligation within that single criterion–strategy row; do not create duplicate identical IDs or treat one boundary as proof of another. Split a criterion when its product outcomes are independently verifiable rather than one cohesive result.

For every owned story whose product and proof boundaries are defined and whose coverage is being assessed, record a proof table after the acceptance criteria, or link an equally accessible canonical assessment when the project maintains it separately. Use one row per acceptance criterion and strategy with exactly `Acceptance Criterion | Proof Strategy | Current Evidence | Status`. Each row lists the examined representative evidence by test type and evaluates all types required by that strategy. Record the actual outcome, required real or mocked boundaries and rationale alongside the table, keyed by criterion and strategy, or in a linked canonical assessment. Do not add another table column. Use `✅ Met` only after every required obligation is examined and established; `⚠️ Insufficient` when at least one relevant proof exists but another required obligation is missing or insufficient; `❌ Missing` only when the assessed scope confirms no relevant proof for the required obligations; `🔎 Unverified` when a required assertion or boundary is unknown; and `📝 Pending` for a named unresolved product or proof decision. An unknown required obligation takes precedence over a numerical coverage ratio; retain separately any confirmed gaps. A reference-only story does not own a duplicate table. An unresolved draft can defer strategy selection by recording its missing decision and `📝 Not assessed` in the overview.

### Recording evidence by required test type

Use one `Current Evidence` segment for each type in the strategy ID, in its declared order. Separate segments with `; `. Within a segment, write `TYPE: ` followed by one or more concrete test references separated by `+`; put an examination state after **each** reference. Use a Markdown link to a test or a reproducible test identifier in backticks. For example:

```text
UNIT: `tests/unit/task.test.ts#create` (examined); E2E: `tests/e2e/task.spec.ts#create` (unexamined)
UNIT: [first test](tests/task.test.ts#first) (examined) + [second test](tests/task.test.ts#second) (examined, insufficient); E2E: None linked
UNIT: Not assessed; E2E: Not assessed
```

`(examined)` is a reviewer's explicit attestation that the test's assertions and exercised boundaries were examined for the applicable obligation; it does not claim this reference alone proves the entire obligation. `(examined, insufficient)` identifies a reviewed reference that is insufficient by itself; it may contribute partial evidence alongside other examined references. `(unexamined)` records a known reference not yet reviewed. Do not infer an examination state from an ID, path, title, marker or automated scan. A reviewer must explicitly assess whether the examined references together prove every required outcome and boundary before marking a strategy `✅ Met`. An unexamined reference or an insufficient reference alone does not establish a missing proof.

For example, one examined unit test may prove authorization and another examined unit test may prove persistence. If the reviewer verifies that both are required and together establish the unit obligation, record both references under `UNIT`, mark each `(examined)`, and document their combined sufficiency. Neither marker establishes that conclusion automatically. If an E2E type is also required, its proof remains a separate obligation.

`None linked` means only that no representative reference is linked for that test type. It does **not** establish that no relevant test exists, and by itself never justifies `❌ Missing`. If the relevant test scope has not been searched, use `🔎 Unverified` and `Not assessed` in the overview; record a confirmed absence only after examining that scope and state the assessment in the canonical evidence. `Not assessed` means the test evidence itself is unknown, not that tests are absent. Record actual real or mocked boundaries and the reason they are required in the adjacent criterion–strategy notes or linked canonical assessment, independently of the test type. Execution status and product acceptance are not encoded by `(examined)`.

The separators `; ` and `+` delimit segments and references. Keep those separators and table pipes out of reference labels and backticked identifiers; use short labels or encode literal delimiters in identifiers. In Markdown link destinations percent-encode literal semicolons, pipes, plus signs and ambiguous parentheses as `%3B`, `%7C`, `%2B`, `%28` and `%29`. This makes multiple references parseable without tying the convention to a language or test runner.

A criterion is covered only when every required type in every assigned strategy is `✅ Met`. Count that criterion once in the story overview, never once per test or per strategy. If any required assertion or proof obligation has not been examined, use `🔎 Not assessed` for the story's coverage target rather than a speculative ratio; retain known confirmed gaps and describe unknown evidence separately. Test execution results and dates belong in CI or a run record. Evidence of implementation and product acceptance remain separate from this coverage assessment.

## Acceptance-criterion traceability

Give every criterion a stable `AC-US-*` ID, even when no automated test exists. Keep representative test titles focused on observable behavior and use concise declarative present-tense phrases rather than prefixing titles with `should`. Do not require a test-type prefix such as `[UNIT]`: determine the type from the assertions and exercised boundary, following the project registry.

When one representative test proves exactly one criterion, prefix its test title with the criterion ID. When a suite represents one story, prefix the enclosing suite title with the story ID; the individual path title uses its criterion ID when it proves one criterion. The enclosing story ID and a single criterion ID are hierarchical context, not two criterion proofs and do not by themselves require a `Covers` block. When one coherent test proves two or more canonical IDs, put a structured `Covers` block immediately before the smallest representative test and list every ID; do not use a `Covers` block for just one ID:

```typescript
it("[AC-US-TASK-001-01] creates a task for an authorized member", () => {
  // Assert the criterion's observable outcome.
});

/**
 * Covers:
 * - [AC-US-TASK-001-02]
 * - [AC-US-TASK-001-03]
 */
it("applies the task's access and validation rules", () => {
  // Assert each criterion attributed to this test.
});
```

For test frameworks without editable titles, suites or adjacent comments, use equivalent framework metadata or the project's nearest maintained test-to-ID mapping, and report the limitation. Keep identifiers next to the assertions they represent. One criterion can have several representative tests for distinct obligations or failure paths; avoid tagging incidental low-level tests merely to improve a report. Update or remove markers when the assertions no longer prove the outcome.

An identifier, comment, metadata entry or test path is a traceability aid, not proof of assertion quality, runtime behavior or a successful current run. Inspect representative assertions and their scope before declaring an obligation met. A missing marker is a traceability gap, not proof that behavior or tests are absent.

## Traceability inventory

For an assessed scope, maintain or generate a reviewable inventory linking each owned criterion and its assigned strategy to the smallest representative tests, their application and declared test type, and the actual boundaries or mocks. Record criteria with no direct marker separately from tests confirmed absent after review; retain unmapped test files as a review queue. Also identify technical-only tests and feature-level links without attributing them to a criterion merely because they share a file or implementation. A static inventory is traceability metadata: it cannot establish assertion quality, product intent, current access or the latest passing run.

Projects may use their own scripts or test metadata to generate this inventory. Do not assume a particular programming language, report location, command, CI provider or test runner. If the inventory cannot classify a boundary or test type, mark it unknown and inspect the test instead of inferring proof from a filename or a strategy name.

## Worked criterion-to-overview example

The following fictional assessment uses three criteria from `US-TASK-008`. Criterion 01 describes one cohesive result: an authorized member creates a task and sees the resulting task in the project. The backend and frontend rows assess their respective responsibilities for that one outcome. The registry defines `PS-BACKEND-UNIT-E2E` as requiring both test types, and `PS-FRONTEND-E2E` as requiring an E2E test. The boundary and examined assertions below belong to this example only. The backend E2E must cross the real service boundary; the frontend E2E may mock that boundary because its assigned obligation is limited to the visible client result.

| Acceptance Criterion | Proof Strategy        | Current Evidence                                                     | Status          |
| -------------------- | --------------------- | -------------------------------------------------------------------- | --------------- |
| `AC-US-TASK-008-01`  | `PS-BACKEND-UNIT-E2E` | UNIT: `tests/unit/tasks.test.ts#create` (examined); E2E: None linked | ⚠️ Insufficient |
| `AC-US-TASK-008-01`  | `PS-FRONTEND-E2E`     | E2E: `tests/e2e/tasks.spec.ts#create` (examined)                     | ✅ Met          |
| `AC-US-TASK-008-02`  | `PS-BACKEND-UNIT`     | UNIT: `tests/unit/tasks.test.ts#reject-title` (examined)             | ✅ Met          |
| `AC-US-TASK-008-03`  | `PS-FRONTEND-E2E`     | E2E: `tests/e2e/tasks.spec.ts#list` (examined)                       | ✅ Met          |

Proof boundaries and rationale:

- `AC-US-TASK-008-01` / `PS-BACKEND-UNIT-E2E`: Backend persists an authorized task; a real service hand-off is required.
- `AC-US-TASK-008-01` / `PS-FRONTEND-E2E`: Frontend displays the resulting task; the backend may be mocked for this fictional client obligation.
- `AC-US-TASK-008-02` / `PS-BACKEND-UNIT`: Backend rejects an invalid title.
- `AC-US-TASK-008-03` / `PS-FRONTEND-E2E`: Frontend presents an accessible task list; the backend may be mocked for this fictional client obligation.

The real-boundary test scope was examined independently and confirmed that no relevant E2E test proves criterion 01; `None linked` alone would not prove this. Criterion 01 is counted once and is not met: its frontend strategy is met but the backend strategy still lacks its required real-boundary E2E proof. Criteria 02 and 03 each have all assigned strategies met. Assuming the main journey has been assessed as partial, the story summary is:

| User Story  | Main Journey | Coverage Target | Gaps                |
| ----------- | ------------ | --------------- | ------------------- |
| US-TASK-008 | 🚧 Partial   | ⚠️ 2/3 met      | `AC-US-TASK-008-01` |

If any required assertion in this example had not been reviewed, that row would be `🔎 Unverified` and the story's target would be `🔎 Not assessed`, rather than `2/3`. Keep any already confirmed gap visible and identify the unreviewed assertion separately. Neither table represents the latest test execution or a product acceptance decision.

## Authorized adoption and migration

Apply this shared method to new or changed documentation within the authorized scope. Existing projects may continue using their current registry and identifiers until a migration is authorized; do not silently rewrite product requirements, proof boundaries, test markers or identifiers to match the new format. When an authorized migration changes strategy IDs, inspect every definition and its actual obligations, then update all known criterion rows, registry entries, reports, scripts, tests and other consumers together. Old IDs that describe distinct boundaries or mocked behavior cannot be mapped safely by string substitution alone. Preserve each required test type and real or mocked boundary, check for collisions and report references or evidence that could not be verified.

## Test Coverage Overview

Place a separate table immediately after the module status overview. Use one row per story that owns criteria, in the same stable-ID order as the status overview, with exactly these columns: `User Story | Main Journey | Coverage Target | Gaps`. A reference-only story remains in the status overview and links its canonical owner; it has no invented criteria or coverage row.

`Main Journey` describes the assessed primary user path and boundary, using these labels and icons consistently:

- ✅ Integrated: the examined path crosses every real boundary required by that path.
- 🚧 Partial: a journey test covers only part of the required path; focused tests alone are not a partial journey.
- 🧪 Mocked: the journey replaces one or more required boundaries; name them in supporting evidence.
- ⬜ Planned: the intended journey is confirmed absent within the assessed scope.
- ⛔ Blocked: a named dependency or decision prevents the journey or its assessment.
- Not required: the primary browser journey is unnecessary because the story's required proof belongs elsewhere; state why in supporting evidence.
- 🔎 Not assessed: the journey's evidence has not been examined.
- 📝 Draft: the product or proof boundary is undecided; name the missing decision.

Browser describes an environment, not integration. A mocked boundary within a path prevents calling that complete path integrated. A journey can integrate narrower real boundaries while mocking others, but name that scope and describe the full path as partial or mocked. None of these approaches is mandatory for every criterion. Journey state does not determine criterion coverage.

`Coverage Target` is the number of criteria with **all** required proof obligations met over the total number of owned criteria. Count each criterion once, even if it needs multiple obligations. Use `✅ N/N met` for complete coverage, `⚠️ N/M met` for a partially met target, and `❌ 0/M met` when none is met after assessment. If proof obligations or assertions are unknown, use `🔎 Not assessed` and do not present a definitive count; unresolved drafts use `📝 Not assessed`. A criterion with a deliberately mocked or focused proof target can be met without an integrated journey.

`Gaps` lists the full IDs of criteria whose required proof is confirmed absent **or insufficient**. Identify the reason in linked evidence where necessary. Order IDs ascending; compress a run of at least three consecutive IDs as an inclusive range with full IDs at both ends, such as `AC-US-TASK-002-01`–`AC-US-TASK-002-03`. Show shorter runs and isolated IDs individually. Use `—` only when all targets are met; use `Not assessed` for unknown proof rather than asserting a confirmed gap. For a draft, state the unresolved decision instead of inventing a proof target. A missing test marker alone is a traceability gap, not proof that tests or behavior are absent.

The following fictional assessment illustrates the format. Each count reflects examined proof obligations; for `US-TASK-002`, criteria 01–03 lack required proof, 05–06 have insufficient proof, and 04 and 07 have all required proof. `US-TASK-003` has two criteria without proof. The focused proof for `US-TASK-006` does not require a browser journey. `US-TASK-007` is a reference story in the status overview and therefore has no coverage row.

| User Story  | Main Journey    | Coverage Target | Gaps                                                                              |
| ----------- | --------------- | --------------- | --------------------------------------------------------------------------------- |
| US-TASK-001 | ✅ Integrated   | ✅ 3/3 met      | —                                                                                 |
| US-TASK-002 | 🚧 Partial      | ⚠️ 2/7 met      | `AC-US-TASK-002-01`–`AC-US-TASK-002-03`, `AC-US-TASK-002-05`, `AC-US-TASK-002-06` |
| US-TASK-003 | ⬜ Planned      | ❌ 0/2 met      | `AC-US-TASK-003-01`, `AC-US-TASK-003-02`                                          |
| US-TASK-004 | 🔎 Not assessed | 🔎 Not assessed | Not assessed                                                                      |
| US-TASK-005 | 📝 Draft        | 📝 Not assessed | Assignment proof boundary undecided                                               |
| US-TASK-006 | Not required    | ✅ 2/2 met      | —                                                                                 |

A test identifier, path or static label is traceability, not evidence of assertion quality or of a current successful run. Inspect representative assertions and all required boundaries before counting an obligation as met. A linked detailed report can explain missing, insufficient or unverified evidence without duplicating the proof matrix in the module. Store the latest execution result, date and artifacts separately. Neither this overview nor a passing test run establishes human acceptance.

## Using tests to discover undocumented behavior

Unmapped tests and technical tests are a review queue, not proof of missing product requirements:

1. Inspect the test assertions, current implementation, reachable journey and existing criteria.
2. If a representative test proves an existing criterion, attach traceability according to the project convention.
3. If it exposes a stable observable outcome or rule missing from the product contract, verify the intended behavior with the appropriate product evidence, then update the owning criterion or assign a new unused ID.
4. Create another story only for a distinct actor goal and benefit, not for an endpoint, component state or test case. Keep technical invariants with their implementation owner.
5. Investigate stale, accidental, inaccessible or conflicting behavior rather than turning it into a product promise.

## Evidence, validation and change

Link the smallest useful set of product entry points, business-rule sources and representative tests from the module. Record the scope and date or revision inspected when the project requires it. A source revision attests to an evidence review, not human product acceptance. After behavior changes, reassess affected criteria and proof; request renewed product review before asserting Done. Preserve unaffected evidence whose scope remains valid. Report unknowns separately from confirmed functional or coverage gaps.
