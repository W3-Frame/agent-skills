# Manual setup

Supported environments for this guide: Codex and Claude Code. Perform these steps only when requested; preserve existing files and instructions. Copy the entire `w3-git-github` folder, including `references`, from this collection into the appropriate location:

| Environment | Project scope, relative to project root | User scope                        |
| ----------- | --------------------------------------- | --------------------------------- |
| Codex       | `.agents/skills/w3-git-github/`         | `~/.agents/skills/w3-git-github/` |
| Claude Code | `.claude/skills/w3-git-github/`         | `~/.claude/skills/w3-git-github/` |

Alternatively use `npx skills add W3-Frame/agent-skills --skill w3-git-github`, select the intended agent and review the proposed project installation; `-g` selects user scope. Repository access is required. Existing installations should be updated deliberately.

Start a fresh agent session after installation. Explicitly invoke `$w3-git-github` in Codex or `/w3-git-github` in Claude Code and check that the agent loads and applies the skill. Agent discovery and automatic selection depend on the environment, installed scope and session; neither is guaranteed by a reminder.

If requested, append a short reminder to the applicable instruction file without replacing existing content: project `AGENTS.md` or user `~/.codex/AGENTS.md` for Codex; project `CLAUDE.md` or user `~/.claude/CLAUDE.md` for Claude Code. Example: “Use w3-git-github when starting implementation intended for delivery or performing relevant Git/GitHub work.” These files are environment-specific, not interchangeable. The skill remains the source of detailed guidance.
