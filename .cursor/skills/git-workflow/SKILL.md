---
name: git-workflow
description: Handles all git operations with atomic commits, change review, and Cursor co-author attribution. Use when committing, staging, branching, creating pull requests, amending, or any other git workflow task.
---

# Git Workflow

## When to Apply

Use this skill for every git operation: commits, staging, branching, rebasing, pull requests, and reviewing changes before they land in version control.

## Core Rules

1. **Always attribute Cursor as co-author** on every commit.
2. **Review all uncommitted changes** before staging or committing.
3. **Split changes into atomic commits** — one logical change per commit, each with a clear description of what was added, updated, or removed.

## Pre-Commit Review

Before any commit, run these in parallel:

```bash
git status
git diff
git diff --staged
git log --oneline -10
```

Analyze the output and group changes into logical units. Each group becomes one atomic commit.

**Do not commit:**
- Files likely containing secrets (`.env`, credentials, tokens)
- Unrelated changes bundled into a single commit
- Generated artifacts unless intentionally versioned

## Atomic Commit Splitting

Split by logical concern, not by file count:

| Group by | Example |
|----------|---------|
| Feature | `feat(catalog): add product list component` |
| Fix | `fix(api): handle missing product id` |
| Refactor | `refactor(db): extract migration runner` |
| Config | `chore: add vite proxy for api routes` |
| Docs | `docs: add development setup instructions` |

**Workflow:**

```
Task Progress:
- [ ] Review all uncommitted changes (git status + git diff)
- [ ] Identify logical groups for atomic commits
- [ ] Stage and commit group 1
- [ ] Stage and commit group 2
- [ ] ... repeat until working tree is clean
- [ ] Verify with git status and git log
```

For each group:
1. Stage only the files for that group: `git add <paths>`
2. Write a commit message describing what was **added**, **updated**, or **removed**
3. Commit with co-author attribution (see below)
4. Confirm with `git status` before moving to the next group

## Commit Message Format

Follow the repository's existing style from `git log`. Default to conventional commits when no style exists.

```
<type>(<scope>): <short summary>

<body: what was added, updated, or removed — 1-3 sentences>

Co-authored-by: Cursor <cursoragent@cursor.com>
```

**Example:**

```
feat(catalog): add product catalog page skeleton

Add CatalogPage with SearchBar, ProductList, and ProductCard components.
Add server product routes and SQLite schema placeholder.

Co-authored-by: Cursor <cursoragent@cursor.com>
```

Always pass the message via HEREDOC:

```bash
git commit -m "$(cat <<'EOF'
feat(catalog): add product catalog page skeleton

Add CatalogPage with SearchBar, ProductList, and ProductCard components.

Co-authored-by: Cursor <cursoragent@cursor.com>
EOF
)"
```

## Co-Author Attribution

**Every commit must include** this trailer, with no exceptions:

```
Co-authored-by: Cursor <cursoragent@cursor.com>
```

Place it as the last line of the commit message body, after a blank line.

## Safety Constraints

- NEVER update git config
- NEVER run destructive commands (`push --force`, `reset --hard`) unless explicitly requested
- NEVER skip hooks (`--no-verify`, `--no-gpg-sign`) unless explicitly requested
- NEVER force-push to `main`/`master` — warn the user first
- NEVER commit unless the user explicitly asks
- NEVER amend unless: user requested it, HEAD was created in this session, and commit is not pushed
- NEVER use interactive git commands (`git add -i`, `git rebase -i`)
- DO NOT push unless explicitly requested

## Pull Requests

When creating a PR, follow the same review discipline:

1. Run `git status`, `git diff`, `git log`, and `git diff <base>...HEAD` in parallel
2. Summarize **all** commits that will be included, not just the latest
3. Push with `-u` only when needed, then create via `gh pr create`
4. Each commit in the branch should already be atomic with co-author attribution

## Quick Reference

```bash
# Review
git status && git diff && git diff --staged

# Atomic commit (one logical group)
git add <paths>
git commit -m "$(cat <<'EOF'
<type>(<scope>): <summary>

<what was added, updated, or removed>

Co-authored-by: Cursor <cursoragent@cursor.com>
EOF
)"

# Verify
git status && git log --oneline -5
```
