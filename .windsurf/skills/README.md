# Windsurf Skills Installation Guide

This document describes how to use the skills installed from [claude-code-templates](https://github.com/davila7/claude-code-templates) in your Windsurf workspace.

## Overview

The skills are organized into the following categories:

- **Agents** - AI specialists for development tasks
- **Commands** - Custom slash commands for workflows
- **Hooks** - Automation triggers
- **Settings** - Configuration files
- **MCPs** - Model Context Protocol integrations

## Installation Location

All skills are installed in:
```
c:/Users/TheosKek/Desktop/core/.windsurf/skills/
```

## Available Skills

### Agents (`.windsurf/skills/agents/`)

| Agent | Description | Tags |
|-------|-------------|------|
| `frontend-developer` | React, Vue, Angular expert | frontend, react, ui |
| `backend-developer` | API, database, microservices | backend, api, database |
| `fullstack-developer` | Complete web apps expert | fullstack, react, node |
| `python-pro` | FastAPI, Django, async Python | python, fastapi, django |
| `typescript-pro` | Advanced TypeScript patterns | typescript, types, patterns |
| `flutter-expert` | Cross-platform mobile apps | flutter, dart, mobile |
| `security-auditor` | Security review specialist | security, audit, vulnerabilities |
| `test-generator` | Comprehensive test creation | testing, tdd, jest |
| `ui-ux-designer` | UI/UX and accessibility | design, ui, accessibility |
| `devops-engineer` | CI/CD, Docker, Kubernetes | devops, docker, k8s |
| `database-specialist` | SQL optimization, schema design | database, sql, postgres |
| `code-architect` | System design, Clean Architecture | architecture, patterns |

### Commands (`.windsurf/skills/commands/`)

| Command | Description |
|---------|-------------|
| `/run-tests` | Execute tests with coverage |
| `/lint-code` | Run ESLint and Prettier |
| `/security-audit` | Security vulnerability scan |
| `/generate-docs` | Generate API documentation |
| `/refactor-code` | Refactor for quality |
| `/git-flow` | Git workflow operations |

### Hooks (`.windsurf/skills/hooks/`)

| Hook | Trigger | Description |
|------|---------|-------------|
| `pre-commit-lint.json` | pre-commit | Auto-lint before commits |
| `pre-commit-tests.json` | pre-commit | Run tests before commits |
| `post-commit-format.json` | post-commit | Format code after commits |
| `prevent-force-push.json` | pre-push | Prevent force pushes |
| `security-scan.json` | pre-commit | Security scan |

### Settings (`.windsurf/skills/settings/`)

| Setting | Description |
|---------|-------------|
| `read-only-mode.json` | view_file-only mode for analysis |
| `strict-typing.json` | Strict TypeScript checking |
| `test-driven-development.json` | TDD workflow config |
| `security-hardening.json` | Enhanced security settings |

### MCPs (`.windsurf/skills/mcps/`)

| MCP | Description |
|-----|-------------|
| `filesystem-mcp.json` | File system operations |
| `github-mcp.json` | GitHub repository operations |
| `postgres-mcp.json` | PostgreSQL database operations |
| `puppeteer-mcp.json` | Browser automation |

## Usage Examples

### Using Agents

```bash
# Activate frontend developer agent
Use the frontend-developer agent to create a responsive React component

# Activate security auditor
Use the security-auditor agent to review this code for vulnerabilities

# Activate test generator
Use the test-generator agent to create unit tests for user.service.ts
```

### Using Commands

```bash
/run-tests --coverage
/lint-code --fix
/security-audit --detailed
/git-flow feature start new-feature
```

### Using Hooks

Hooks are automatically triggered by Git operations:
- `pre-commit-lint` runs ESLint before commits
- `pre-commit-tests` runs tests before commits
- `prevent-force-push` blocks force pushes to main

### Using Settings

Apply settings by referencing them in your workflow:
- Enable `strict-typing` for better TypeScript safety
- Use `test-driven-development` for TDD workflow
- Enable `security-hardening` for secure coding

## Configuration

### Environment Variables

For MCP servers, set these environment variables:

```env
GITHUB_TOKEN=your_github_token
DATABASE_URL=postgresql://user:pass@localhost:5432/db
```

### Customizing Settings

Edit the JSON files in `settings/` to customize:
- Coverage thresholds
- ESLint rules
- Security checks
- Workflow configurations

## Best Practices

1. **Use agents for specialized tasks**: Each agent has deep expertise in its domain
2. **Run commands regularly**: `/lint-code` and `/run-tests` before commits
3. **Enable hooks**: Protect your codebase with pre-commit checks
4. **Configure MCPs**: Set up GitHub and database MCPs for enhanced capabilities
5. **Use settings**: Apply `strict-typing` and `security-hardening` for quality

## Adding New Skills

To add more skills from claude-code-templates:

1. Browse the [component catalog](https://github.com/davila7/claude-code-templates/tree/main/cli-tool/components)
2. Copy the `.md` file to the appropriate `skills/` subdirectory
3. Update this documentation

## Resources

- [claude-code-templates repository](https://github.com/davila7/claude-code-templates)
- [Windsurf Documentation](https://docs.windsurf.com)
- [Component System Guide](https://github.com/davila7/claude-code-templates/blob/main/CLAUDE.md)
