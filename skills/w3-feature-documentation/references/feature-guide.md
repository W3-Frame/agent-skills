# Feature documentation guide

Use this guide to document planned, in-progress, and implemented product capabilities. It defines the shared feature documentation contract; project decisions determine the actual requirements. Do not invent intent, implementation, test results, or product acceptance. Apply it to new and changed documentation within the authorized scope, preserving existing requirements and links while planning any broader migration.

For the acceptance and human review contract, see [Acceptance and review](acceptance-and-review.md). For proof boundaries, representative tests, and coverage, see [Evidence and traceability](evidence-and-traceability.md). Use the bundled [catalogue template](../templates/feature-catalogue.md), [module template](../templates/module.md), and [proof strategy registry template](../templates/proof-strategies.md) for new documentation. The installed references and their source repository are the shared guide: do not copy a second guide into each project.

## Concepts and feature eligibility

- **Module:** a functional domain grouping related capabilities and owning their shared product model.
- **Submodule:** an optional functional grouping of related features within a module; it does not require a separate document.
- **Feature:** a capability enabling an actor to achieve a distinct, observable outcome, independent of implementation and access channel.
- **User story (US):** an actor's need and desired benefit: **As** an actor, **I want** a capability, **so that** I achieve an outcome. A feature generally has one default story with the same title; additional stories express distinct actor goals within that capability.
- **Acceptance criterion (AC):** a cohesive, independently verifiable functional outcome or business rule for a story. Each criterion has an identifier and a checkbox.

For example, task management is a module and task organization can be a submodule. Creating, editing, and deleting a task are separate features when each achieves a distinct outcome. Do not create features merely for routes, UI clicks, technical layers, components, or access channels. Inspect the product model before regrouping historical entries.

Document accepted or explicitly proposed capabilities, including those not yet implemented or accessible. Label proposed scope, unknowns, and outstanding product decisions. A planned capability need not have an entry point. For a claim of current access, inspect the relevant navigation or API entry point, meaningful actions, permissions, and guards; otherwise say access is not assessed. Exclude placeholders, playgrounds, orphaned routes, and technical mechanisms as standalone capabilities unless they deliver an independent product outcome.

## Ownership and layout

Keep one canonical owner for each kind of information:

| Information                                                       | Canonical owner                                        |
| ----------------------------------------------------------------- | ------------------------------------------------------ |
| Module and feature navigation, scope and summarized status        | Feature catalogue                                      |
| Product model, feature stories, criteria, story status and review | Owning module document                                 |
| Detailed feature-specific rules that would obscure the journey    | Focused document linked from the owning story          |
| Shared architecture, API or technical behavior                    | The relevant implementation or technical documentation |
| Decisions and trade-offs                                          | Product decisions or ADRs                              |
| Executable behavior and evidence                                  | Code and tests                                         |
| Active delivery and historical changes                            | Issues, pull requests and version control              |

Use `docs/features/README.md` as the default catalogue and `docs/features/<module>/README.md` as the default module document. A project may retain an established module file path such as `docs/features/tasks.md`. Preserve valid project paths and identifiers unless a migration is authorized. Focused companion documents are useful where needed, but the story remains discoverable and links to its details. Do not split a single product journey by implementation layer or duplicate its criteria in an index.

The catalogue lists modules and features, intended scope and story status. It links to each canonical feature and mirrors the story's state: for multiple stories show the distribution, such as `1 ✅ Done · 1 🧪 Validation`. It does not own a second set of criteria or infer completion from counts. Keep the catalogue and module views consistent when membership or status changes.

When use-case views help readers navigate the product, place the system-wide overview in the catalogue and detailed module views in their owning module documents. Show the relevant actors, story IDs and statuses; link the stories rather than duplicating their contracts. A use-case view describes intended scope and recorded status, not proof of current access, test coverage or acceptance. Add diagrams only when they clarify the relationships and follow the project's diagram policy.

## Cross-domain relationships

One user action may affect several domains without each domain owning the same action. Give the initiating action, orchestration or shared policy one canonical owner; each affected story owns its distinct observable result. Link the relevant story IDs in both directions when appropriate and name the relationship and responsibilities. For example, the initiating domain owns a transfer and its authorization; the receiving domain owns the resulting balance and availability. A report owns its projection, not a duplicate transfer. Link shared policies to their owner instead of copying them. A test can support criteria in multiple stories without duplicating the operation.

## Identifiers

Assign a unique module prefix and a distinct submodule prefix within the module. A feature in a submodule uses `FEAT-<MODULE>-<SUBMODULE>-<FEATURE>`; a feature directly in a module uses `FEAT-<MODULE>-<FEATURE>`. Use a three-digit feature number unique within its complete prefix. Story and criterion suffixes use two digits and derive from the full feature root:

| Feature                               | Stories                                    | Acceptance criteria                                    |
| ------------------------------------- | ------------------------------------------ | ------------------------------------------------------ |
| `FEAT-TASK-ORG-001`, one story        | `US-TASK-ORG-001`                          | `AC-US-TASK-ORG-001-01`, `AC-US-TASK-ORG-001-02`       |
| `FEAT-TASK-ORG-001`, multiple stories | `US-TASK-ORG-001-01`, `US-TASK-ORG-001-02` | `AC-US-TASK-ORG-001-01-01`, `AC-US-TASK-ORG-001-02-01` |
| `FEAT-TASK-002`, no submodule         | `US-TASK-002`                              | `AC-US-TASK-002-01`                                    |

When adding a second story, rename the existing single story to the `-01` story suffix and rename all its criteria under that new story root. For example, `US-TASK-ORG-001` becomes `US-TASK-ORG-001-01`, and `AC-US-TASK-ORG-001-01` becomes `AC-US-TASK-ORG-001-01-01`. Assign the second story `US-TASK-ORG-001-02`. Update known catalogue entries, links, anchors, references, tests, traceability metadata and other consumers; check collisions, preserve requirements and report consumers that cannot be verified or updated. A separate mapping deliverable is not required. Renaming can break external links; identify known external consumers and report any that cannot be updated.

Otherwise keep identifiers stable. Allocate each criterion sequence number once within its story, do not renumber on reordering or deletion, and do not reuse retired numbers. Keep an AC's ID when it moves between categories. Once a feature has used multiple story suffixes, retain those suffixes if one story is later removed. When discussing a changed module or submodule structure, proactively assess whether identifiers still reflect it. Apply any approved ID change with the same consumer checks, preserving legacy IDs and requirements outside the requested migration.

## Required catalogue and module contents

Start the catalogue with its purpose and status legend. Provide a module navigation table and feature tables grouped by module. Each feature row identifies the feature, links to its owning definition, and shows intended scope and the story status or distribution. Mark undecided or proposed scope explicitly.

The module document is the canonical reviewable product contract. Present, in a logical reading order:

1. **Title and scope:** domain, actors, boundaries and intended scope; mark open decisions.
2. **Product model and lifecycle:** terminology, relationships, shared rules and state transitions needed to understand the stories. Include diagrams when they clarify the model and follow project diagram conventions.
3. **Status overview:** one row per story with its ID and link, feature, actor, intended scope and status.
4. **Coverage overview:** one row per owned story using `User Story | Main Journey | Coverage Target | Gaps`, with the journey boundary, met criteria over the total and separate counts for insufficient, missing, unverified and pending criteria, plus gaps and unknowns. This is separate from product status and does not imply the latest tests passed. Reference-only stories have no invented coverage row.
5. **Features and stories:** group features under functional submodules when useful. Each feature has its stable ID, title, scope and specification state; each owned story has its ID, actor, need, benefit and the three acceptance-criteria categories described below. Add an optional short journey when needed to understand a complex flow, links to dependencies and cross-domain owners, and a canonical per-criterion, per-strategy proof assessment for assessable stories.
6. **Human validation:** record the reviewed story or boundary and date when product review actually occurred. A partial review must not be presented as a review of the entire module.
7. **Implementation evidence:** link the smallest useful set of current entry points, rules and representative tests; identify what was actually examined. Keep technical revision attestations only when the project requires them.
8. **Related documentation, confirmed gaps and unresolved decisions:** link canonical owners and distinguish verified gaps from not-assessed or undecided items. Do not treat a tracking issue as evidence that a gap exists.

The module and catalogue may use project-specific layout, but their canonical ownership, reviewability and consistency must remain clear. Use focused sibling documents when their detail would obscure the main journey; link them rather than repeating the content. Preserve product facts while adopting the standard.

Use a consistent, predictable story order across the module status overview, coverage overview and detailed stories, preferably stable ID order. Review the rendered reading order and keep it consistent when stories are added or moved.

## Acceptance criteria and status

Each owned story organizes its criteria under **Happy Path**, **Business Rules**, and **Edge & Error Cases**. If a category has no applicable behavior after review, explicitly say so instead of inventing a criterion. Write each criterion as one clear pass/fail outcome that survives a visual redesign; group attributes of one coherent result, and split independently failing rules or obligations. Keep visual presentation in the appropriate design or accessibility specification while preserving functional accessibility requirements. Review permissions, limits, errors, recovery and lifecycle outcomes when relevant. See [Acceptance and review](acceptance-and-review.md) for examples and status transitions.

The shared story statuses are 📝 Draft, 📋 To do, 🚧 In Progress, 🧪 Validation, ⏳ Awaiting, ✅ Done, 🚫 Abandoned and 🔗 Reference. A checkbox records implementation verification, not human acceptance. A story enters Validation after its applicable criteria are verified and Done only after required human product review. Unknown evidence or unknown progress must be labeled **Not assessed**, not inferred from an unchecked box. Awaiting identifies the blocker and prior or next state; Abandoned records the decision and reason. A reference story links its canonical owner instead of duplicating criteria or implying validation.

## Change and review process

1. Read project instructions, product vision, decisions, current documentation and open questions. Separate accepted intent, proposals and unknowns.
2. Establish each actor, distinct result, scope, owner, module and optional submodule. Verify access claims through actual entry points and permissions.
3. Review the existing product model, stories, rules and representative implementation and tests. Discovering an existing test does not by itself establish product intent.
4. Define or revise features, stories and categorized criteria. Resolve product decisions with the appropriate decision-maker or record them as unresolved. Review identifier structure and update consumers for authorized changes.
5. Assess each criterion against current evidence and the intended proof boundary; distinguish unverified, missing and insufficient evidence. Update story status, human-review scope and date from actual evidence and review.
6. Update the catalogue, module overview and links together. Keep delivery history in its canonical tracking system and preserve other requirements outside scope.
7. Check acceptance quality, proof boundaries, status and checkbox consistency, ID uniqueness, links, rendered reading order and applicable project documentation checks. Report decisions, evidence, unverified references and validation actually performed.
