---
name: refactor-code
description: Refactor code to improve quality, readability, and performance
category: utilities
tags: [refactor, clean-code, performance, maintainability]
author: claude-code-templates
version: 1.0.0
---

# Refactor Code Command

Refactor code to improve quality following best practices.

## Usage

```bash
# Analyze and suggest refactors
/refactor-code --analyze

# Apply safe refactors
/refactor-code --apply

# Focus on specific file
/refactor-code src/user.service.ts

# Apply performance optimizations
/refactor-code --performance

# Apply SOLID principles
/refactor-code --solid
```

## Refactoring Types

### Safe Refactors
- Extract method
- Rename variables
- Add type annotations
- Format code

### Structural Refactors
- Split large functions
- Extract classes
- Apply design patterns
- Improve naming

### Performance Refactors
- Memoize expensive calls
- Use proper data structures
- Optimize loops
- Reduce allocations

## Best Practices

- Write tests before refactoring
- Use version control
- Refactor in small steps
- Verify after each change
