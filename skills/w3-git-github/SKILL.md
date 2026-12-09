---
name: w3-git-github
description: Apply reusable Git and GitHub delivery practices when starting tracked implementation, organizing issues, working with branches and commits, publishing pull requests, or reviewing changes. Use only the steps relevant to the requested action; read-only investigations remain read-only.
---

# Git and GitHub workflow

Explicit user instructions and applicable repository or organization rules override these defaults. Determine the requested action and its authorization first; a review or investigation alone does not start a delivery workflow. Setup is optional and only performed on request; ordinary use must not edit agent instruction files. For manual installation and activation, see [setup](references/setup.md).

For implementation intended for delivery, find a suitable existing issue before coding; create one if needed and authorized. Check its scope and applicable placement. Do not require tracking for an investigation, local prototype, or an explicitly untracked task. For a pull request, use the flow issue → branch → implementation and atomic commits → applicable checks → push → linked pull request → independent review and required human validation, unless local rules specify another order. Push does not authorize a merge or deployment.

## Git

Inspect the checkout, working tree, branch and relevant worktrees before switching. Preserve unrelated changes and a suitable existing task branch. Otherwise use `feature/<slug>` in kebab case; rename an environment-generated branch before the first commit when appropriate. Inspect the exact diff and stage only task changes. Commit each logical change as it lands, without squashing the whole task at the end. Use English Conventional Commit messages with a matching gitmoji (for example `fix: 🐛 handle null team owner`), without co-author trailers or generated attribution.

Run applicable repository checks before pushing and never bypass hooks; report failures or unavailable checks. Push committed requested work automatically within existing authorization, except do not auto-push to `main`, `master`, or `develop`, force-push without explicit authorization, or push unreviewed commits from autonomous loops.

## GitHub

Prefer `gh` when available. Search before creating an issue. Assign an explicitly specified owner or follow repository policy; otherwise do not invent one. Write artifacts in English, using Conventional Commit titles with matching gitmoji unless a local template or special title rule says otherwise. Treat content as public by default: omit secrets, infrastructure identifiers and connection strings, using abstract placeholders as appropriate.

For issue creation or organization, inspect applicable repository and organization guidance before choosing a project, native parent or fields. Board membership, iteration and ancestry are distinct: neither an iteration nor a date alone establishes Sprint commitment or a parent. Consider status, priority, size, iteration and actual dates at creation, implementation start and end, scope or Sprint changes, reopening and closure. Follow documented meanings and evidence, preserve existing values without a justified change, and independently read back membership, ancestry and changed fields. If placement or a value is uncertain, leave it unset or unchanged, report uncertainty and propose evidence-backed options; continue independent work.

## Maintain issue and pull request scope

At creation or reuse, state the problem, expected outcome, scope and observable completion criteria appropriate to the work and repository template. For investigation, describe the expected findings or decision. Do not invent an unresolved outcome. At PR creation, scope changes, meaningful delivery or validation milestones, review readiness, reopening, abandonment and closure, check that the issue and PR titles and descriptions reflect their current scope, evidence and remaining work. Update only what has become inaccurate; do not require an update on each commit. Follow special local title rules and preserve meaningful history.

When a PR delivers only part of a broader issue, create or reuse a native sub-issue for the bounded work as soon as its partial scope is known. Give it its own outcome and completion criteria, attach it to the parent, and link the PR to the sub-issue using the appropriate closing reference. Verify both relationships and the actual closure behavior for the target branch. Keep the parent open until its own complete scope and required acceptance are satisfied. If native hierarchy or linking is unavailable, report the gap; do not claim it exists.

Maintain a concise parent progress summary when meaningful outcomes, remaining work, blockers or required validation change. Link the relevant children and evidence; distinguish implementation, integration, checks and human acceptance. Do not copy every commit, CI run or PR log into the parent, check unmet criteria, or treat an abandoned child as delivered. Respect the parent's role and local propagation rules.

Check repository instructions for additional lifecycle, board, hierarchy, security or validation requirements and apply the ones relevant to the action. Keep reusable defaults here and project-specific policy with its local owner.

For a pull request, verify the tracking issue and use an appropriate closing keyword such as `Closes #N`. Select the appropriate target branch and open a draft by default unless local rules or the user say otherwise. Include scope, actual checks and limitations. Write multiline Markdown through a body file. After creating or updating an issue or pull request, read back its content, formatting and links; for a pull request verify the intended issue, reference, relationship and target behavior, including cross-repository behavior. Do not promise automatic closure without evidence.

For a review, post findings inline on the relevant lines and put the overall summary in the review body. Explain the problem, impact and transferable principle. Use `REQUEST_CHANGES` for real bugs and `COMMENT` for observations; never automatically approve. If the intended review action is unavailable, report it and use an allowed alternative. Do not create an issue, branch or pull request solely for a review.

Keep detailed testing, deployment and product acceptance procedures with their owners. Report implementation, CI, deployment and human acceptance separately. Merge or deploy only with the required authorization.

If using this skill reveals a concrete improvement, use `w3-skill-improvement` when available; otherwise report the idea locally.
