# Adoption examples

These fictional scenarios illustrate the standard. Inspect the actual project, its instructions and automation before proposing changes; the examples do not authorize a migration.

| Situation                                                     | Proposal                                                                                                                       | Risk to review                                                                                 |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| A project has module directories and strict freshness checks. | Keep the supported directories, map guides individually, and retain existing checks until an approved replacement is verified. | Moving paths into YAML must not silently break existing consumers or weaken evidence rules.    |
| A project has one file per module and a decision register.    | Keep the supported module files and review decisions individually before proposing ADRs.                                       | Preserve identifiers and historical records; do not invent context, alternatives, or approval. |
| A project already has manifests and partial ADR replacements. | Compare its schema and validators to the standard and preserve accepted decision history.                                      | Do not mark an entire multi-decision ADR superseded when only one decision changed.            |
| A project has feature flows and a separate planning system.   | Identify the owner and audience of each before proposing changes.                                                              | Moving a flow can break a testing agent or another consumer; avoid parallel canonical stories. |
| A small site has only a README.                               | Propose only documentation useful to that site.                                                                                | Do not create a product tree or ADRs merely to fill a template.                                |

## Status mapping during adoption

A mapping is a proposal, not evidence that a story meets its target definition. A previously unassessed status has no automatic mapping: leave status and evidence unassessed until examined. Map a prior `Awaiting validation` to `🧪 Validation` only when implementation verification is complete and human review is pending. `⏳ Awaiting` identifies a specific external action, decision or dependency; record its reason and the state to return to. A behavior change may require renewed implementation verification and human review.

Present the exact current and target owners, paths, status mappings, links, identifiers, local controls and migration risks for approval before applying changes.
