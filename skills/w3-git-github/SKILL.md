---
name: w3-git-github
description: Apply reusable Git and GitHub delivery practices when starting tracked implementation, organizing issues, working with branches and commits, publishing pull requests, or reviewing changes. Use only the steps relevant to the requested action; read-only investigations remain read-only.
---

# Git and GitHub workflow

Explicit user instructions and applicable repository or organization rules override these defaults. Determine the requested action and its authorization first; a review or investigation alone does not start a delivery workflow. Setup is optional and only performed on request; ordinary use must not edit agent instruction files. For manual installation and activation, see [setup](references/setup.md).

For implementation intended for delivery, follow the applicable lifecycle below. Do not require tracking for a read-only investigation, local prototype, or explicitly untracked task. Apply only the stages relevant to the requested action; do not assume authorization to merge or deploy.

## 1. Shared rules

- Prefer `gh` for GitHub operations. Search before creating an issue. Assign an explicitly specified owner or follow repository policy; otherwise do not invent one.
- Write GitHub artifacts in English, using Conventional Commit titles with matching gitmoji unless a local template or special title rule says otherwise. Treat content as public by default: omit secrets, infrastructure identifiers and connection strings, using abstract placeholders.
- Read repository and organization instructions for additional lifecycle, board, hierarchy, security and validation requirements. Apply the relevant local rules and keep their details with their local owners.
- Read back created or updated issues and PRs to verify content, formatting and links. Independently verify native hierarchy, board membership and changed fields when applicable. After changing a parent, read back the child’s parent and both affected parents’ child lists. Verify the exact Project item and its fields separately, including for cross-repository issues. Report unavailable access and unresolved evidence.

## 2. Issue lifecycle

### 2.1. Create or reuse

Find a suitable issue before implementation; create one if needed and authorized. Use the repository template and express the problem, expected outcome, scope and observable completion criteria at the level appropriate to the work. For investigation, state the expected findings or decision; do not invent an unresolved outcome. Verify the title reflects the issue's scope.

When project placement applies, inspect local guidance and search the applicable plans, existing hierarchy and related issues for candidate native parents before creating or reusing tracked work. Select and attach an evidenced parent within the authorized scope; read back the child and parent relationships. If no parent is needed under local rules, record that disposition. If candidates, commitment or authorization remain uncertain, present the candidates, supporting evidence and missing decision; leave the relationship unresolved and continue independent work. Revisit unresolved placement when opening the PR and at closure; do not treat an empty parent as a completed assessment. Board membership, Sprint iteration and ancestry are distinct: neither an iteration nor a date alone establishes a commitment or a parent. Consider applicable status, priority, size, iteration and actual dates. Preserve existing values without a justified change; leave uncertain values unset or unchanged, report the gap and continue independent work.

### 2.2. Move or split tracked work

Before moving an issue, verify its agreed scope, existing native parent, descendants, links and any project placement. When all of its scope moves, reparent the issue and preserve links to its former context and its historical outcomes, dates and acceptance. When only part moves, create or reuse a bounded delivery issue under the new parent and link it to the original issue; do not move unrelated scope. Reconcile the old and new parent chains and applicable project fields, then independently read back the child's parent, both affected parent child lists and exact project items. If ownership, destination or scope is uncertain, leave the relationship unchanged and report the gap.

### 2.3. Start implementation

Confirm that the issue still describes the agreed work and has the appropriate owner and placement. Record the actual start and update applicable project fields according to their documented meanings and available evidence. Prepare a branch and make atomic commits as described below.

### 2.4. Deliver and maintain progress

At a meaningful scope change, delivery or validation milestone, reassess the issue title, description, criteria, blockers and applicable project fields. Update inaccurate information and preserve meaningful history. Do not require an issue update for every commit or CI run.

Classify each issue by its own role and agreed scope: a delivery issue, coordination issue or outcome can have different progress and completion criteria. Keep durable scope, plan, dependencies and criteria in the issue description. Record a significant decision or milestone in the appropriate history when authorized and supported by repository practice.

For a parent, keep a concise summary of delivered outcomes, remaining work, blockers and pending validation when those change. Link relevant children and evidence. Distinguish implementation, integration, checks and human acceptance; do not check unmet criteria, treat an abandoned child as delivered, or copy the execution log into the parent. When scope, dependencies, blockers, evidence or completion changes, trace the concrete impact through the hierarchy and related issues:

1. Read the changed issue and its native parent chain. At each relevant ancestor, inspect sibling issues and their open descendants, and other explicitly related issues when a shared dependency, assumption, scope, sequence, criterion or evidence may be affected. Read closed issues when needed for context; do not change their state without evidence and authorization.
2. Follow an affected branch downward through its open children and onward to related open issues when the same concrete impact applies. Track visited issues to avoid repeated work or cycles. Stop exploring a branch when no concrete impact remains; an adjacency or a shared parent alone is not a reason to change an issue.
3. For each affected issue, reconcile its own title, description, dependencies, blockers, criteria and applicable project fields with verified evidence and authorized scope. Preserve unrelated content, existing decisions and human acceptance; report uncertainty instead of inventing a change. Read back changes and update the relevant parent summary when warranted.

This impact traversal is independent of the ancestor closure assessment: an ineligible ancestor stops the closure sequence, not investigation of a demonstrated impact in another branch or higher in the hierarchy. Respect each issue's role and local propagation rules.

#### 2.4.1. Report issue impacts to the user

Lead the user-facing report with the concrete outcome or proposed change and its observable effect. If a decision or validation is genuinely required, state what needs a decision, how to inspect it (a preview, artifact or link), and the available next action. If access is unavailable, say so explicitly; do not imply that a preview exists or that acceptance is complete. If no decision is needed, state what happens next or that nothing is required. Do not add an approval gate or delay work already authorized.

Distinguish proposals awaiting approval from authorized or completed work, and report implementation, CI, merge, deployment and human acceptance according to the evidence. Never present anticipated merge, validation or closure as completed. Write explanations in the user's language; do not post the report as a GitHub comment unless explicitly authorized.

After the outcome and any decision, include impact evidence in a form proportional to the task, such as concise prose, a list or a table. Identify the starting issue, relationships inspected, assessment completeness and access or evidence limits. Include the originating issue and every issue with a concrete impact, proposed change or unresolved finding; identify cross-repository issues unambiguously. For each, preserve its relationship, concrete effect, action and status (applied, proposed, pending or no change), relevant evidence links and unresolved gaps. Distinguish an applied change and its readback from a proposal or pending action. If no related issue is impacted, say so with the inspected scope; do not imply uninspected branches were checked. Summarize large results only if every impacted issue remains individually identifiable. Use links for issue and PR references. See [reporting examples](references/reporting-examples.md).

### 2.5. Complete, abandon or reopen

At implementation completion, record the actual finish and applicable project fields without implying that review or acceptance has finished. Close an issue as completed only when its own scope, criteria and required validation are satisfied. Record cancellation or abandonment accurately rather than presenting it as delivery. On reopening, reconcile the issue, parent progress and applicable fields with the work still needed, preserving prior evidence.

## 3. Pull request lifecycle

### 3.1. Open

Verify the tracking issue, target branch and intended scope. Open a draft by default unless local rules or the user say otherwise. The title and description must reflect the actual change, its boundary, relevant checks and limitations. Link the tracking issue with an appropriate closing keyword such as `Closes #N`. Write multiline Markdown through a body file.

If the PR covers only part of a broader issue, create or reuse a native sub-issue for the bounded work as soon as its partial scope is known. Give the child its own outcome and completion criteria, attach it to the parent and link the PR to that child. Keep the parent open until its own complete scope and required acceptance are satisfied. If native hierarchy or linking is unavailable, report the gap; do not claim it exists.

For a PR that may complete an issue and its ancestors, traverse the native parent chain from the delivery issue upward. At each open ancestor, assess its own complete scope, relevant descendants, linked delivery PRs, blockers, required evidence and owner or validator decisions. If the PR merge is the only remaining condition for that ancestor, add its own closing keyword to the PR alongside the delivery issue (for example, `Closes #10`, `Closes #11`, `Closes #12`). Continue to the next parent and stop adding closing references at the first ancestor that is not eligible or at the root. A closed or abandoned child alone is not evidence of delivery. If hierarchy or evidence cannot be verified, stop the closure assessment, report the gap and do not invent eligibility.

Do not add a closing reference to an issue that still needs work, validation or a decision after merge. Link it without a closing keyword when useful and reassess it later. Before an authorized merge, repeat this assessment against current issue state and the current PR head; remove any closing references that are no longer justified.

Read back the PR and verify each intended issue, reference, native relationship and actual closing behavior for the target branch, including cross-repository cases. Automatic closure depends on GitHub's target-branch behavior and repository settings. Do not promise automatic closure without evidence.

### 3.2. Change scope or prepare for review

When scope, a meaningful delivery milestone or validation changes, reassess the PR title and description against the actual diff and evidence. Reconcile the linked issue and parent progress as needed. Before requesting review, check that the current PR describes what is included, what remains, the checks actually run and their limitations. Do not require a description update for every commit.

### 3.3. Check PR workflows

Identify the checks expected from the changed paths and workflow triggers, and inspect the current PR head and its required checks together. A missing, pending, skipped, cancelled or timed-out check, API error, or a successful check on an earlier head is not proof that the current head passed. Inspect failures and report missing or unavailable evidence; distinguish CI from required human review and acceptance.

When waiting is part of the authorized task, prefer a verified event-driven listener; otherwise group reads and use a polling interval adapted to observed workflow durations and repository guidance. After attaching or reconnecting a listener, read current state to avoid missed events. On a new push, reassess expected checks for the new head. Before reporting checks complete or an authorized merge, read the current head and all applicable required checks and commit statuses again. Do not wait for checks when the user did not request monitoring and the task is otherwise complete.

### 3.4. Review

Post findings inline on the relevant lines and put the overall summary in the review body. Explain the problem, impact and transferable principle. Use `REQUEST_CHANGES` for real bugs and `COMMENT` for observations; never automatically approve. If the intended review action is unavailable, report it and use an allowed alternative. Do not create an issue, branch or PR solely for a review.

### 3.5. Merge, close or reopen

Merge or deploy only with required authorization. Before an authorized merge, verify the current PR head, applicable checks and required reviews or human decisions. Reassess every issue marked for closure, including parents, against its own criteria; remove a closing reference if its issue will not be complete at merge. After merge, closure without merge or reopening, verify the PR and linked issue states. Reassess the native parent chain for eligible closures; close eligible ancestors within authorized scope, record a concise completion rationale with evidence in the appropriate existing artifact, and stop the closure sequence at the first ineligible ancestor or the root. Reconcile parent progress and applicable project fields; where the target branch or settings did not close an eligible issue automatically, verify the evidence and close it when authorized. A merged PR or green CI alone does not establish product acceptance or completion of a broader issue.

## 4. Branches, commits and push

Inspect the checkout, working tree, branch and relevant worktrees before switching. Preserve unrelated changes and a suitable existing task branch. Otherwise use `feature/<slug>` in kebab case; rename an environment-generated branch before the first commit when appropriate. Inspect the exact diff and stage only task changes. Commit each logical change as it lands, without squashing the whole task at the end. Use English Conventional Commit messages with a matching gitmoji (for example `fix: 🐛 handle null team owner`), without co-author trailers or generated attribution.

Run applicable repository checks before pushing and never bypass hooks; report failures or unavailable checks. Push committed requested work automatically within existing authorization, except do not auto-push to `main`, `master`, or `develop`, force-push without explicit authorization, or push unreviewed commits from autonomous loops.

Keep detailed testing, deployment and product acceptance procedures with their owners. Report implementation, CI, deployment and human acceptance separately.

If using this skill reveals a concrete improvement, use `w3-skill-improvement` when available; otherwise report the idea locally.
