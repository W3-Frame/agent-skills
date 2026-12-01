# W3 documentation standard

Use the same locations for the same kinds of information. Start with a root `README.md` and `AGENTS.md`; add a `CLAUDE.md` relay when Claude is used. Create the documentation below when it has useful content; do not create empty placeholders or invent decisions. User and repository instructions remain controlling. Existing projects need an approved migration plan before changing owners or paths.

| Location                                                               | Owner and purpose                                                                                |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `README.md`                                                            | Project introduction and getting started.                                                        |
| `AGENTS.md`                                                            | Repository-specific agent instructions and links to task skills.                                 |
| `CLAUDE.md`                                                            | Claude entry point linking shared agent guidance, when used.                                     |
| `docs/README.md`                                                       | Documentation navigation.                                                                        |
| `docs/product/vision.md`, `docs/product/roadmap.md`                    | Product direction and outcomes; distinguish proposals from decisions.                            |
| `docs/features/README.md`                                              | Product module and feature catalogue.                                                            |
| `docs/features/<module>.md`                                            | Preferred module owner: stories and acceptance criteria.                                         |
| `docs/features/<module>/README.md`                                     | Alternative module owner when additional focused files are useful.                               |
| `docs/implementation/README.md`, `docs/implementation/architecture.md` | Technical navigation and shared current behavior. Add focused capability files only when useful. |
| `docs/adr/README.md`, `docs/adr/NNNN-short-title.md`                   | ADR guidance, manually maintained index and individual consequential decisions.                  |
| `docs/development/README.md`, `docs/development/testing.md`            | Contributor and development guidance.                                                            |
| `docs/operations/README.md`, `docs/operations/deployment.md`           | Operational and deployment guidance when needed.                                                 |

A feature has one canonical owner, regardless of module layout. Additional files should explain distinct material and be linked, not duplicate stories or criteria. Use `w3-feature-documentation` or the established project convention for product story content. Do not migrate identifiers or paths without approval.

## Story status labels

Use the following icon and text together in new catalogues: 📝 Draft, 📋 To do, 🚧 In Progress, 🧪 Validation, ⏳ Awaiting, ✅ Done, 🚫 Abandoned, and 🔗 Reference. The feature-documentation guide defines their meaning; the text remains readable when icons are unavailable. Preserve existing statuses and identifiers until an approved migration.

## Evidence paths

When documenting an existing implementation, place `<module>.paths.yaml` beside `<module>.md`, or `implementation-paths.yaml` beside the module directory's `README.md`. A purely proposed feature needs no manifest. Each manifest is a YAML mapping with exactly two required lists, `source_paths` and `evidence_paths`, containing repository-root-relative file or directory paths. Empty lists mean no paths are recorded: they do not establish absence of code or tests. Explain unassessed evidence and meaningful gaps in the module document. Keep product stories, criteria, test outcomes and human acceptance in their respective owners, not the manifest.

```yaml
source_paths:
  - apps/client/src/accounts.ts
evidence_paths:
  - apps/client/tests/accounts.test.ts
```

The bundled [validator and setup instructions](../scripts/README.md) check manifests that exist: YAML shape, corresponding module owner, and referenced paths. Paths identify potential evidence; they do not establish test execution, coverage, behavior, or acceptance. Additional freshness, ownership, and generated-status checks remain project-specific. Follow stronger existing requirements until an approved change replaces them.

## Decision records

Use [the ADR template](../templates/adr.md) with `Proposed`, `Accepted`, `Superseded`, and `Deprecated` statuses. Add a record to the index; record acceptance only with evidence of authorized approval. Keep each decision's historical meaning. For partial replacement, identify the exact decision replaced and retain the remaining decisions; respect existing project labels without imposing a new partial-status system. See the [guide](documentation-guide.md) for when ADRs are recommended.

See [adoption examples](adoption-examples.md) for project comparisons and status mapping limits.

## Adopting this standard

Inspect only the requested scope. Show current and target owners, each proposed create/move/change, instruction text, incoming links, identifiers, local automation, validation and risks in the [proposal](../templates/setup-proposal.md). Ask for approval before applying setup or migration changes. Retain stronger local controls, accepted decisions and unrelated content. Never invent historical ADR context; leave unverified migration details unresolved. Install relevant shared W3 skills as needed; local skills may add project-specific rules. Installation does not prove automatic discovery or invocation.
