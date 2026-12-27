# Evidence and traceability

This reference is part of the [feature documentation guide](feature-guide.md). A product contract, implementation verification, intended test coverage, the latest test run and human acceptance are distinct facts. Choose evidence according to the rule, responsible boundary and failure risk, then report what was actually examined.

## Choosing proof

For each owned criterion, identify its observable result, responsible component or system boundary, and the evidence needed to verify that result. An independently failing hand-off may need an integrated journey, while a local rule can be established by a focused test. A mocked browser journey does not prove the real service hand-off; frontend and backend tests do not automatically establish integration. Integrated tests are not mandatory for every criterion. Multiple distinct obligations may require multiple pieces of evidence; one coherent test can support multiple criteria if its assertions prove each one.

A project may define a proof-strategy registry and per-criterion proof tables. Reuse those where present; a registry, specific labels or a specific framework are not mandatory for every project. An unresolved draft may defer a proof boundary while naming the missing decision. Record current evidence, missing or insufficient proof and unassessed assertions separately. Keep the latest test execution result and its date or artifact in CI or a run record, rather than presenting a static coverage inventory as a passing run.

## Representative traceability

Give every criterion a stable ID, including those without automated tests. Link or tag representative tests at the smallest meaningful test or suite using the project's established mechanism. Use one most-specific ID for a test that proves one criterion and explicit metadata for a coherent test that proves several. Keep metadata near the assertions, and update or remove it when the test no longer proves the outcome. A criterion may need more than one test for distinct risks. Avoid tagging incidental low-level tests solely to improve a coverage report.

An identifier, comment or test path is a discovery and traceability aid; it is not proof of assertion quality, runtime behavior or a successful current run. Inspect the representative assertions and their scope before calling a proof obligation met. If a marker is stale or assertions do not establish the outcome, treat the evidence as unverified or insufficient and identify the gap. A missing reference is a traceability gap, not proof that behavior or tests are absent.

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
