---
name: lint-code
description: Run ESLint and Prettier to ensure code quality and formatting
category: utilities
tags: [lint, eslint, prettier, code-quality, formatting]
author: claude-code-templates
version: 1.0.0
---

# Lint Code Command

Run code linter and formatter to ensure code quality.

## Usage

```bash
# Run ESLint
/lint-code

# Fix auto-fixable issues
/lint-code --fix

# Run with Prettier
/lint-code --format

# Check specific files
/lint-code src/**/*.ts

# Show detailed output
/lint-code --verbose
```

## Configuration

```json
{
  "eslint": {
    "extends": [
      "airbnb-base",
      "plugin:@typescript-eslint/recommended",
      "prettier"
    ],
    "rules": {
      "no-console": "warn",
      "no-unused-vars": "error",
      "prefer-const": "error"
    }
  },
  "prettier": {
    "semi": true,
    "singleQuote": true,
    "tabWidth": 2,
    "trailingComma": "es5"
  }
}
```

## Best Practices

- Run lint before committing
- Fix warnings, don't ignore them
- Use consistent code style
- Configure editor integrations
- Use pre-commit hooks
