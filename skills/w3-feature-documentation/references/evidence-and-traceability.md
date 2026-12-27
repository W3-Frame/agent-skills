# Evidence and traceability

This reference is part of the [feature documentation guide](feature-guide.md). A product contract, implementation verification, intended test coverage, the latest test run and human acceptance are distinct facts. Choose evidence according to the rule, responsible boundary and failure risk, then report what was actually examined.

## Choosing proof

For each owned criterion, identify its observable result, responsible component or system boundary, and the evidence needed to verify that result. An independently failing hand-off may need an integrated journey, while a local rule can be established by a focused test. A mocked browser journey does not prove the real service hand-off; frontend and backend tests do not automatically establish integration. Integrated tests are not mandatory for every criterion. Multiple distinct obligations may require multiple pieces of evidence; one coherent test can support multiple criteria if its assertions prove each one.

A project may define a proof-strategy registry and per-criterion proof tables. Reuse those where present; a registry, specific labels or a specific framework are not mandatory for every project. An unresolved draft may defer a proof boundary while naming the missing decision. Record current evidence, missing or insufficient proof and unassessed assertions separately. Keep the latest test execution result and its date or artifact in CI or a run record, rather than presenting a static coverage inventory as a passing run.

## Representative traceability

Give every criterion a stable ID, including those without automated tests. Link or tag representative tests at the smallest meaningful test or suite using the project's established mechanism. Use one most-specific ID for a test that proves one criterion and explicit metadata for a coherent test that proves several. Keep metadata near the assertions, and update or remove it when the test no longer proves the outcome. A criterion may need more than one test for distinct risks. Avoid tagging incidental low-level tests solely to improve a coverage report.

An identifier, comment or test path is a discovery and traceability aid; it is not proof of assertion quality, runtime behavior or a successful current run. Inspect the representative assertions and their scope before calling a proof obligation met. If a marker is stale or assertions do not establish the outcome, treat the evidence as unverified or insufficient and identify the gap. A missing reference is a traceability gap, not proof that behavior or tests are absent.

For each story, summarize the main journey boundary, assessed criterion coverage and known gaps or **Not assessed**. Count a criterion as covered only if every required proof obligation is met; explain the counting basis and do not infer a percentage or claim full coverage when the boundary or assertions have not been examined. Reference-only stories do not acquire invented criteria or coverage. A project's detailed mapping and run artifacts should be linked rather than duplicated in the durable overview.

Define journey labels consistently with the project's strategy. **Integrated** means the examined journey crosses every real boundary required by the specified path; **Partial** means an actual journey test covers only part of that path, not merely that focused tests exist; **Mocked** means relevant boundaries are replaced and should be identified; **Browser** describes the test environment and does not alone identify its boundaries; **Planned** means the intended journey is confirmed absent in the assessed scope; **Not assessed** means its evidence has not been examined. A mocked boundary within a path prevents calling that complete path integrated. A journey can integrate a narrower set of real boundaries while mocking others, but name that narrower scope and describe the full path as partial or mocked. Browser alone never establishes integration. None of these approaches is required for every criterion. These labels do not describe a recent test result.

Make gap terminology precise. If a column means **no relevant tests**, list a criterion only when that absence has been confirmed within the assessed scope. If it instead summarizes **unmet proof obligations**, distinguish absent tests from present but insufficient or unreviewed evidence. Use `—` only when no gap of the stated kind is identified in the assessed scope, and **Not assessed** where mapping was not examined. Missing traceability alone is not proof that relevant tests do not exist. Explain partial or insufficient proof in the overview or a linked report.

## Using tests to discover undocumented behavior

Unmapped tests and technical tests are a review queue, not proof of missing product requirements:

1. Inspect the test assertions, current implementation, reachable journey and existing criteria.
2. If a representative test proves an existing criterion, attach traceability according to the project convention.
3. If it exposes a stable observable outcome or rule missing from the product contract, verify the intended behavior with the appropriate product evidence, then update the owning criterion or assign a new unused ID.
4. Create another story only for a distinct actor goal and benefit, not for an endpoint, component state or test case. Keep technical invariants with their implementation owner.
5. Investigate stale, accidental, inaccessible or conflicting behavior rather than turning it into a product promise.

## Evidence, validation and change

Link the smallest useful set of product entry points, business-rule sources and representative tests from the module. Record the scope and date or revision inspected when the project requires it. A source revision attests to an evidence review, not human product acceptance. After behavior changes, reassess affected criteria and proof; request renewed product review before asserting Done. Preserve unaffected evidence whose scope remains valid. Report unknowns separately from confirmed functional or coverage gaps.
