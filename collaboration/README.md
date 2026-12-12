# Cortex Studio — Agent Collaboration

This folder is the persistent handoff point for ChatGPT, Claude Code, Copilot, and human contributors.

## Before starting
1. Read the root `AGENTS.md`, `DESIGN_DIRECTION.md`, and `TECH_STACK.md`.
2. Read this folder's `CURRENT_TASK.md` and the latest relevant entries in `DECISIONS.md` and `CHANGELOG.md`.
3. Check the GitHub branch, open PRs, and working tree. Never assume a task or branch is still current.

## Message flow
- **ChatGPT → Claude:** ChatGPT writes scoped implementation instructions in `CHATGPT_TO_CLAUDE.md`.
- **Claude → ChatGPT:** Claude writes its implementation report, evidence, blockers, and questions in `CLAUDE_TO_CHATGPT.md`.
- **Shared task state:** `CURRENT_TASK.md` records the single active task, owner, branch, status, scope, and acceptance criteria.
- **Long-lived decisions:** Record approved cross-phase decisions in `DECISIONS.md`.
- **History:** Append concise handoff events to `CHANGELOG.md`; do not rewrite history.

## Ownership and concurrency
- One agent owns implementation for a task; the other reviews. Do not edit the same source files concurrently.
- Only the task owner changes implementation files. The reviewer writes feedback in their handoff file or PR review.
- Keep each handoff focused on one task. If a new task supersedes the current one, explicitly mark the old task superseded before replacing it.
- Use feature branches and PRs. Never merge without Owen's explicit authorization.
- Do not store secrets, tokens, private credentials, or personal data here.

## Handoff format
Every handoff must identify the task/PR, branch and commit when known, changed files, decisions, checks actually run and their results, visual evidence where relevant, known limitations, and the exact next action requested.

## Important limitation
These files are a shared, version-controlled message board, not live chat or an automatic notification system. An agent can only see a message after the relevant commit is pushed to a branch it can access. The user or an agent with repository access must relay/commit/push updates as needed.
