# Documentation setup and maintenance guide

## Choose a setup

Start with the stated need and existing owners. In a new project, recommend the smallest useful combination; a project may need none of the options below. In an existing project, compare its canonical paths and conventions to the [shared standard](standard.md), and propose a staged migration without creating parallel owners. Offer only options relevant to the request, individually or in combination:

- **Navigation and ownership:** clarify where readers find existing material and which document owns a topic when the project needs it. An index can link existing owners without moving them.
- **Product and feature documentation:** use the project's convention or `w3-feature-documentation` for product stories and acceptance criteria when stakeholders need a shared account of product capabilities. Do not infer product requirements from a template.
- **Decision records:** suggest an ADR practice when consequential choices need durable context and tradeoffs. Reuse existing records, naming, statuses, and decision authority.
- **Agent guidance:** propose focused repository-specific instructions when they would help agents navigate or maintain the agreed documentation. Show exact proposed instruction text and obtain approval before changing an instruction file.

A proposal is not permission to edit. Use the [proposal template](../templates/setup-proposal.md) to present options, exact files, effects, rationale, assumptions, and untouched scope. Wait for the user's selection or approval, then apply only that scope. Do not create empty placeholders, migrate without approval, or invent missing facts.

## Maintain content

Update the relevant owner when an approved change affects its intended or current content. Distinguish intended behavior from verified current behavior when both are recorded, and label proposals and unknowns instead of presenting them as facts. Preserve established identifiers and unrelated content. Keep historical decision rationale distinct from current behavior and delivery tracking.

Evidence and verification should follow the project's existing rules and the user's request. Use the standard manifest when documenting an existing implementation. This skill does not require links from every claim to code or tests, running tests, CI freshness checks, or generated status. Record what was actually verified and leave unknowns explicit.

## Record and evolve decisions

An ADR is useful for a consequential product or technical decision whose context, alternatives, and tradeoffs should remain understandable. Recommend ADRs for maintained applications, platforms, APIs, libraries, SDKs and smart contracts; use them case by case for internal tools, simple sites and disposable prototypes. Routine implementation changes do not automatically need one. Adapt the [ADR template](../templates/adr.md) or the project's existing format; prefer one coherent decision per record.

Distinguish proposed decisions from accepted ones and use the project's statuses and decision authority. Do not claim acceptance without evidence. Describe the context, choice, alternatives, consequences, and relevant decision or approval evidence available; leave unresolved questions explicit.

When a later decision replaces an earlier one, create a new record identifying the earlier record and the exact scope replaced. Preserve the earlier record's meaning and link the records according to project conventions. Mark the earlier record `Superseded` only when all of its decisions are wholly replaced. If only one decision in a broader record changes, identify that decision precisely in the new record and leave the earlier record's remaining decisions applicable; do not mark the whole record superseded or introduce a partial-status system. Preserve an existing partial-replacement label where a project already uses one. Current behavior belongs in its existing owner, not solely in historical ADRs.
