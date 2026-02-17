---
name: git-flow
description: Execute common Git workflows like commit, branch, merge, and rebase
category: git
tags: [git, workflow, commit, branch, merge, rebase]
author: claude-code-templates
version: 1.0.0
---

# Git Flow Command

Execute common Git workflows and operations.

## Usage

```bash
# Create feature branch
/git-flow feature start feature-name

# Finish feature
/git-flow feature finish feature-name

# Create release
/git-flow release start v1.0.0

# Hotfix
/git-flow hotfix start hotfix-name

# Interactive rebase
/git-flow rebase -i HEAD~5

# Commit with conventional messages
/git-flow commit "feat: add new feature"

# Undo last commit (soft)
/git-flow undo

# Amend last commit
/git-flow amend
```

## Branch Naming

| Type | Example |
|------|---------|
| Feature | feature/user-auth |
| Bugfix | bugfix/login-issue |
| Hotfix | hotfix/security-patch |
| Release | release/v1.0.0 |
| Chore | chore/update-deps |

## Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

Types: feat, fix, docs, style, refactor, test, chore
