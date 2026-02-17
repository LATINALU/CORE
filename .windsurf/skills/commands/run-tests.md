---
name: run-tests
description: Execute all tests in the project with coverage report
category: testing
tags: [testing, jest, coverage, vitest, pytest]
author: claude-code-templates
version: 1.0.0
---

# Run Tests Command

Run all tests with coverage reporting.

## Usage

```bash
# Run all tests
/run-tests

# Run with coverage
/run-tests --coverage

# Run specific test file
/run-tests --testPathPattern=user.service.test.ts

# Run in watch mode
/run-tests --watch

# Run with verbose output
/run-tests --verbose
```

## Configuration

```json
{
  "testRunner": "jest",
  "coverage": true,
  "coverageThreshold": {
    "global": {
      "branches": 80,
      "functions": 80,
      "lines": 80,
      "statements": 80
    }
  },
  "testPatterns": ["**/*.test.ts", "**/*.spec.ts"],
  "excludePatterns": ["node_modules", "dist", "build"]
}
```

## Best Practices

- Run tests before committing
- Maintain 80%+ code coverage
- Use descriptive test names
- Follow AAA pattern (Arrange, Act, Assert)
- Mock external dependencies
- Test edge cases and error handling
