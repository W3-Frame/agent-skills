# Evidence and traceability

This reference is part of the [feature documentation guide](feature-guide.md). A product contract, implementation verification, intended test coverage, the latest test run and human acceptance are distinct facts. Choose evidence according to the rule, responsible boundary and failure risk, then report what was actually examined.

## Proof strategy and ownership

Each acceptance criterion owns the proof strategies needed to establish its independently verifiable outcome. An assessable criterion must have at least one applicable registered strategy; an empty strategy set never counts as covered. When its proof boundary is undecided, record the missing decision and leave the coverage unassessed. A user story summarizes the strategies and coverage of its owned criteria; do not add a separate story-level proof obligation or apply every strategy in a story to every criterion. If a project distinguishes use cases from user stories, link the relevant stories and criteria without treating those concepts as interchangeable. Select proof from actual ownership, risk and material boundaries, not merely from the technologies present in a journey.

Name each strategy `PS-<APP>-<TYPE>[-<TYPE>...]`, using uppercase alphanumeric tokens separated by hyphens. `<APP>` identifies an application or domain according to the project registry, such as `BACKEND`, `FRONTEND`, `DASHBOARD` or `CONTRACT`. The registry must state how an application is attributed to each test type; do not infer it from the test file location or the systems a journey happens to traverse. Use a single token such as `BACKOFFICE` for an application whose name has multiple words. `<TYPE>` names a required test type, such as `UNIT`, `INTEGRATION`, `BROWSER` or `E2E`. Projects may define other unambiguous application and type tokens in their registry; do not assume that every project has a frontend, backend or a particular framework. Use a consistent ordering of test-type tokens within the project and never repeat a token within one ID.

For example, `PS-BACKEND-UNIT-E2E` requires both a backend unit test and an end-to-end test attributed to the backend under the project’s rule; `PS-FRONTEND-E2E` requires end-to-end proof attributed to the frontend. All types in one strategy are cumulative. An acceptance criterion may require several strategies, and all strategies assigned to that criterion are cumulative too. A single test may support several criteria or strategies only when its examined assertions and boundaries actually prove each obligation; a marker alone does not establish this. Apply the project’s attribution rules: a cross-application journey does not automatically become a separate E2E test for each system it crosses.

A project may attribute E2E tests to their starting application: a journey starting at the frontend is `FRONTEND-E2E` even if it crosses the backend or contracts; a backend-started or contract-started journey is respectively `BACKEND-E2E` or `CONTRACT-E2E`. Another project may choose a different explicit attribution. Define the rule in the project registry and apply it consistently to both strategies and `Current Evidence`. Under entry-point attribution, merely traversing another application does not create another E2E type for that application.

`E2E` identifies a test type, not a guarantee that every system boundary is real. Examine the actual boundary and any mocked or stubbed dependency for each criterion and strategy. A mocked path cannot prove a hand-off that requires a real dependency. A unit-test pair does not prove integration. Do not require E2E for every criterion or project: select the types necessary to prove the relevant outcome and failure risk. Attribute a test to each required type it genuinely establishes; do not count a single test as multiple test types merely because it traverses several components.

## Strategy registry and criterion assessment

Discover or maintain one canonical project registry listing each application's allowed test-type tokens and their meanings, together with the rule and canonical ordering used to compose strategy IDs. Each combination is determined by this vocabulary; do not require a separate registry row for every ID. Follow the [project proof registry workflow](proof-registry.md) before creating or changing definitions. Use [`templates/proof-strategies.md`](../templates/proof-strategies.md) as a starting point. A registry records the project's proof vocabulary and composition rule; it is project data, not a copied W3 guide. Do not define the same ID differently in different feature documents. Assess each criterion’s applicable outcome and boundaries, since the same strategy ID can apply to different outcomes and boundaries. Each use must remain independently assessable. If the same criterion and strategy require multiple independently failing boundaries, assess each obligation for that single criterion–strategy row; do not create duplicate identical IDs or treat one boundary as proof of another. Split a criterion when its product outcomes are independently verifiable rather than one cohesive result.

For every owned story whose product and proof boundaries are defined and whose coverage is being assessed, record a proof table after the acceptance criteria, or link an equally accessible canonical assessment when the project maintains it separately. Use one row per acceptance criterion and strategy with exactly `Acceptance Criterion | Proof Strategy | Current Evidence | Status`. Each row lists the examined and established application and test types for the criterion and evaluates all types required by that strategy. Do not add another column or require a separate boundary-and-rationale section. Use `✅ Met` only after every required obligation is examined and established; `⚠️ Insufficient` when at least one relevant proof exists but another required obligation is missing or insufficient; `❌ Missing` only when the assessed scope confirms no relevant proof for the required obligations; `🔎 Unverified` when a required assertion or boundary is unknown; and `📝 Pending` for a named unresolved product or proof decision. An unknown required obligation takes precedence over a numerical coverage ratio; retain separately any confirmed gaps. A reference-only story does not own a duplicate table. An unresolved draft can defer strategy selection by recording its missing decision and `📝 Not assessed` in the overview.

### Recording current evidence

`Current Evidence` is an attestation of the application and test types whose actual assertions and boundaries have been reviewed and establish their applicable proof of the criterion, not a list of test references or assessment notes. Group verified types by application in the project’s canonical order, using `APPLICATION-TYPE[-TYPE...]`; separate application groups with `+`. For example:

```text
FRONTEND-UNIT-E2E + BACKEND-UNIT
```

Include all verified types for the criterion, even when a type is not required by a particular strategy row. Repeat the same evidence in each strategy row of that criterion. Do not add a `PS-` prefix, test links, status annotations or rationale to this cell. A token attests that the reviewer examined the relevant tests and determined that their assertions and exercised boundaries establish the applicable proof of the criterion; existence, an identifier or an automated scan alone does not justify it. The attestation does not claim that the test passed in the latest run or that product acceptance occurred.

Use `Not assessed` when no relevant test has been reviewed. Use `None verified` when one or more tests were examined but none yet establishes sufficient proof and the search or review is incomplete; it does not claim that no other proof exists. Use `None identified` only after a sufficiently complete search of the relevant scope and examination of its candidates found no established proof; it does not prove that no relevant test exists outside that scope. These states describe the criterion as a whole and are repeated on all of its strategy rows. When only part of the evidence has been reviewed, list the verified tokens and leave the status of any strategy with unexamined requirements `🔎 Unverified`. A missing test marker is a traceability gap, not proof of absence. If every required application and type for a strategy is present as established proof and the required boundaries are satisfied, mark that row `✅ Met`; other strategies for the same criterion may remain `🔎 Unverified`. Keep the project’s existing test-to-criterion markers, reports and execution records as the source for investigation; do not require a duplicate evidence or rationale document.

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

For an assessed scope, use the project’s representative test-to-criterion markers or existing reports to identify tests, applications, test types and relevant boundaries. Generate a reviewable inventory when needed; do not require a duplicate document. Record criteria with no direct marker separately from tests confirmed absent after review; retain unmapped test files as a review queue. Also identify technical-only tests and feature-level links without attributing them to a criterion merely because they share a file or implementation. A static inventory is traceability metadata: it cannot establish assertion quality, product intent, current access or the latest passing run.

Projects may use their own scripts or test metadata to generate this inventory. Do not assume a particular programming language, report location, command, CI provider or test runner. If the inventory cannot classify a boundary or test type, mark it unknown and inspect the test instead of inferring proof from a filename or a strategy name.

## Worked criterion-to-overview example

The following fictional assessment uses three criteria from `US-TASK-008`. Criterion 01 describes one cohesive result: an authorized member creates a task and sees the resulting task in the project. In this fictional project, the backend and frontend rows assess their respective responsibilities for that outcome under its own attribution rule. The same current evidence is repeated on both rows because it describes the entire criterion, not just the row’s strategy.

| Acceptance Criterion | Proof Strategy        | Current Evidence              | Status          |
| -------------------- | --------------------- | ----------------------------- | --------------- |
| `AC-US-TASK-008-01`  | `PS-BACKEND-UNIT-E2E` | `FRONTEND-E2E + BACKEND-UNIT` | ⚠️ Insufficient |
| `AC-US-TASK-008-01`  | `PS-FRONTEND-E2E`     | `FRONTEND-E2E + BACKEND-UNIT` | ✅ Met          |
| `AC-US-TASK-008-02`  | `PS-BACKEND-UNIT`     | `BACKEND-UNIT`                | ✅ Met          |
| `AC-US-TASK-008-03`  | `PS-FRONTEND-E2E`     | `FRONTEND-E2E`                | ✅ Met          |

The real-boundary test scope was examined independently and confirmed that no relevant E2E test proves criterion 01; verified tokens alone do not show whether an unlisted type has been searched. Criterion 01 is counted once and is not met: its frontend strategy is met but the backend strategy still lacks its required real-boundary E2E proof. Criteria 02 and 03 each have all assigned strategies met. Assuming the main journey has been assessed as partial, the story summary is:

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

Keep product entry points, business-rule sources and representative tests discoverable through the project’s existing documentation and test-to-criterion markers. Record the scope and date or revision inspected when the project requires it. A source revision attests to an evidence review, not human product acceptance. After behavior changes, reassess affected criteria and proof; request renewed product review before asserting Done. Preserve unaffected evidence whose scope remains valid. Report unknowns separately from confirmed functional or coverage gaps.
