# W3 Frame Agent Skills

Reusable tools for AI agents across projects, including skills, guides, and templates. Each skill is a folder containing a `SKILL.md` and its bundled resources. These tools avoid repeating guidance without embedding a particular project's product decisions.

## Available skills

| Skill                                                                      | Purpose                                                                                                 |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [w3-documentation-management](skills/w3-documentation-management/SKILL.md) | Propose a tailored documentation setup for user approval and guide ongoing documentation and decisions. |
| [w3-feature-documentation](skills/w3-feature-documentation/SKILL.md)       | Create and maintain a product feature catalogue, user stories, and acceptance criteria.                 |
| [w3-git-github](skills/w3-git-github/SKILL.md)                             | Apply shared Git and GitHub practices for tracked delivery, issues, pull requests, and reviews.         |
| [w3-skill-improvement](skills/w3-skill-improvement/SKILL.md)               | Propose actionable improvements to W3 Frame skills as GitHub issues.                                    |

The documentation management skill bundles a [shared documentation standard](skills/w3-documentation-management/references/standard.md), an optional [manifest validator](skills/w3-documentation-management/scripts/README.md), a [setup and maintenance guide](skills/w3-documentation-management/references/documentation-guide.md), a [setup proposal template](skills/w3-documentation-management/templates/setup-proposal.md), and an adaptable [ADR template](skills/w3-documentation-management/templates/adr.md). The feature documentation skill separately owns its product-story guidance.

## Install all skills globally

Install the complete W3 Frame collection for your user, then choose the agents you use when prompted:

```sh
npx skills add W3-Frame/agent-skills --skill '*' --global
```

Start a new agent session if needed. Installation does not guarantee automatic skill selection; invoke the relevant skill explicitly when needed. To update installed global skills, use `npx skills update -g`; to discover newly added skills from tracked sources, use `npx skills update -g --discover`. Check for project-local copies of the same skill and follow the agent's precedence rules to avoid using an outdated version. For project-scoped or individual installation, see the sections below.

## Documentation setup

Install the standalone skill globally for the agents you select:

```sh
npx skills add W3-Frame/agent-skills --skill w3-documentation-management --global
```

Alternatively, copy the entire `skills/w3-documentation-management` directory, including `references`, `templates`, and `scripts`, to your agent's skill directory. For Codex, use `.agents/skills/w3-documentation-management/` in the project or `~/.agents/skills/w3-documentation-management/` for personal use. Start a new session or restart the agent if needed.

Explicitly invoke `w3-documentation-management` using your agent's syntax (for example, `$w3-documentation-management` in Codex) and describe the setup you need. The skill presents a tailored proposal and waits for your approval before applying setup changes. Installation alone does not guarantee discovery or automatic invocation; availability depends on the agent and session.

## Install globally

With Node.js and npm installed, install the feature documentation skill for your user:

```sh
npx skills add W3-Frame/agent-skills --skill w3-feature-documentation --global
```

Choose your agents when prompted and review the CLI's proposed changes before confirming. A project-scoped copy can take precedence over a global installation depending on the agent; audit and remove obsolete project copies and wrappers when migrating, then verify actual discovery in a new session. See the [skills CLI documentation](https://github.com/vercel-labs/skills#readme) for agent selection, updates, and other options.

Alternatively, copy the entire `skills/w3-feature-documentation` folder, including its references and templates, into your agent's global skill directory. For Codex, use `~/.agents/skills/w3-feature-documentation/`. Restart the agent or start a new session if needed for discovery. The [shared feature guide](skills/w3-feature-documentation/references/feature-guide.md) is also readable directly in this repository; do not maintain a separate copy in each project.

Installed skills are snapshots: changes to this repository do not update them automatically. Use the skills CLI to check and update installations it manages. If you copied a bundle manually, replace the complete bundle manually, including new and removed resources. Verify the selected version and its references in each agent after updating.

## Use

Ask the agent to document a product capability, or explicitly invoke `w3-feature-documentation` using the syntax supported by your agent (for example, `$w3-feature-documentation` in Codex). Provide the relevant product context and decisions; the skill does not infer them from its guide. Review the resulting specifications and unresolved decisions with the product owner.

Install `w3-skill-improvement` as well to help capture useful improvements discovered while using W3 Frame skills:

```sh
npx skills add W3-Frame/agent-skills --skill w3-skill-improvement --global
```

It searches for existing proposals and, when authorized, creates a sanitized issue in this repository. `w3-feature-documentation` invokes it when available and it discovers a concrete improvement. Skills do not run automatically on every agent action; install both skills in the same scope and agent for this workflow.

## Git and GitHub workflow

Install `w3-git-github` for tracked delivery and relevant Git or GitHub tasks:

```sh
npx skills add W3-Frame/agent-skills --skill w3-git-github --global
```

The [manual setup guide](skills/w3-git-github/references/setup.md) covers project and user scope, explicit invocation and optional reminders for Codex and Claude Code. Installation or instruction-file changes are only performed when requested; automatic skill selection is not guaranteed.

## Upgrading from the previous name

The skill was renamed from `feature-documentation` to `w3-feature-documentation`. Install the new name using the command above, then remove the old installation if you no longer need it:

```sh
# For a project installation, run from the project root.
npx skills remove feature-documentation

# For a global installation, use this instead.
npx skills remove feature-documentation -g
```

Review the removal prompt, especially if another source also provides a skill with the old name. If you copied the old folder manually, remove that copy manually instead. Restart the agent or start a new session after the change.

## Maintaining this collection

Install the development dependency with `npm ci`. Run `npm run format` to format supported files and `npm run format:check` to check them without changes. CI runs the check on pushes and pull requests.

Prefix every skill name with `w3-` and add it under `skills/<skill-name>/` with a `SKILL.md` containing the matching YAML `name` and a `description`. For task-oriented skills, add a brief instruction to use `w3-skill-improvement` when available if using the skill reveals a concrete improvement, and to report the idea locally otherwise. Keep supporting material in the same folder so installations remain self-contained. Changes to shared guidance affect future installations; consumers should update their installed copy deliberately.
