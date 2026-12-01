---
name: w3-documentation-management
description: Propose and, with user approval, set up or improve project documentation and agent guidance; advise on maintaining documentation and recording significant decisions.
---

# Documentation management

Follow the user's instructions, repository rules, established documentation owners, and decision authority. Adapt the [documentation guide](references/documentation-guide.md) to the requested scope; this skill does not establish product facts. Use the shared paths as the target standard; existing repositories require an approved convergence plan.

## Setup or adoption

1. Inspect relevant repository and agent instructions and the documentation that owns the requested subjects. Limit inspection to the requested setup, not a full documentation audit. Identify existing paths, conventions, decision authority, and gaps relevant to the request.
2. Summarize the current setup and present a small, tailored proposal before editing. Use the [setup proposal template](templates/setup-proposal.md) as needed. State the desired outcome, relevant combinable options and recommendation, exact files to create or change, rationale, assumptions, and untouched scope. Compare existing owners and paths to the standard; show a staged convergence plan and preserve existing owners until migration is approved. Show the proposed text and effect of any change to `AGENTS.md`, `CLAUDE.md`, or another agent instruction file.
3. Ask the user to choose or approve the proposed changes. Wait for approval before applying setup changes, including any agent instruction file. Apply only the approved scope; if approval covers only part of the proposal, leave the rest untouched. Resolve material changes in scope with the user before applying them.
4. Preserve unrelated content and existing identifiers. Summarize changes, choices still unresolved, and any limitations. Do not invent a product vision, roadmap, feature behavior, decision, or approval. Do not create empty documents merely to fill a structure.

For ongoing documentation work, use the guide's conditional guidance. For product stories and acceptance criteria, follow the project's existing convention or use `w3-feature-documentation` if available; this skill defines no competing catalogue. For a consequential decision, adapt the [ADR template](templates/adr.md) to the project's conventions and decision authority.

If using this skill reveals a concrete, reusable improvement to its instructions, use `w3-skill-improvement` if available to propose it; otherwise report the idea locally. Do not invent improvements just to create an issue.
