# Project proof strategy registry

The registry is the canonical catalogue of a project's strategy IDs, application and test-type vocabulary. It is shared by that project's feature documents; it is project data, not a copy of the W3 guide or a central catalogue of product-specific obligations. Follow [Evidence and traceability](evidence-and-traceability.md) for the ID grammar, cumulative obligations and criterion assessment.

## Discover or create

1. Inspect project instructions, testing documentation, feature modules, existing strategy references and tooling. Find the existing canonical registry, its owners, application/type vocabulary, type ordering, definitions and known consumers. Check the latest product and proof decisions; do not infer architecture or evidence from an ID or a test filename.
2. If a canonical registry exists, use its owner and path. If several conflicting registries or a missing ownership decision prevent a safe change, identify the conflict and request the appropriate decision. Do not silently select, merge or overwrite a competing registry.
3. If no registry exists and creation is in scope, use `docs/testing/proof-strategies.md` as the default path, respecting applicable project instructions. Start from the bundled [registry template](../templates/proof-strategies.md), replace its fictional examples with project-approved vocabulary and strategies, and link the project registry from the relevant feature modules. Do not copy this guidance into the project or assert unexamined test evidence.
4. Define distinct uppercase single-token application names, test types and one stable type order for the project. Give each strategy ID its application, complete ordered set of required test types, and reusable meaning. Each type is required; define real or mocked boundaries and rationale on the criterion–strategy assessment, not as an invented global product rule.

## Add and reuse a strategy

1. Identify the criterion's outcome, owning application, independently failing boundaries, and required test types from decisions and examined context. If the obligation or boundary is undecided, record the decision and leave coverage unassessed rather than inventing a strategy.
2. Search the canonical registry for the same application and the same required types in the project's canonical order. Reuse the existing ID when its meaning applies; record the criterion-specific boundary and rationale in the assessment. Distinct boundaries may use the same strategy ID but must be explicitly assessed and evidenced for each criterion.
3. If no matching definition exists, construct `PS-<APP>-<TYPE>[-<TYPE>...]` using the registered tokens and ordering. Reject duplicate types, collisions, reordered aliases for an existing set, and an existing ID with a conflicting meaning. Add one reusable definition to the registry and assign it only to criteria that actually require those types. Multiple applicable strategies on one criterion are cumulative.
4. List each required type in `Current Evidence`, with actual representative references and examination states. Leave missing or unexamined evidence explicit. Recalculate a criterion or story's coverage only from evidence actually reviewed; a new registry row does not create tests, pass a run, or grant acceptance.

For a fictional task project, the registry already defines `PS-BACKEND-UNIT` for a backend-owned rule requiring a unit test. A second criterion with that same proof need reuses the ID and states its own rule and boundary in its assessment. If a third criterion additionally needs an E2E test, add `PS-BACKEND-UNIT-E2E` once and assign it to that criterion: both types are required. This example does not establish any real project's proof needs.

## Change or retire a strategy

Treat an assigned ID as stable. Before any authorized edit, search the registry, feature and criterion rows, test markers and mappings, reports, scripts, validators, tests and other known references. Determine which product outcomes, proof types, boundaries, current evidence and coverage or review states are affected; inspect consumers rather than relying on a name-only replacement.

A changed application or required test-type set requires a new ID matching the new tokens. Never silently redefine an existing ID's application, cumulative types or substantive meaning. If a semantic correction is required, identify its consumers and affected obligations, obtain any required decision, and apply the authorized change while preserving requirements and explicit evidence. A wording-only clarification must not change the proof contract. Assign a new strategy to an existing criterion only when its product decision and proof boundary justify it; reassess evidence and report unknowns rather than carrying forward `✅ Met` automatically.

Retire a definition only after its known uses are removed or migrated and the affected links and tooling are updated. Do not reuse a retired ID for a different meaning. If some consumers cannot be verified or updated, preserve their existing definitions and requirements, report the limitation and leave the migration incomplete. Do not renumber criteria or alter human acceptance merely to change registry structure; behavior or proof changes require the review described in the shared guide.

## Validate and report

Check strategy grammar, canonical type order, registry uniqueness, collisions and that each assessable owned criterion links to defined strategies. Verify that every required type and real or mocked boundary has assessed evidence or an explicit unknown; preserve known gaps and the distinction between static markers, latest execution and product acceptance. Check affected catalogue and module links, reports, scripts and applicable project checks. Report the registry path, definitions added or reused, impacted consumers, changed proof boundaries, checks performed and unresolved references or decisions. Do not claim tests passed or a migration completed without evidence.
