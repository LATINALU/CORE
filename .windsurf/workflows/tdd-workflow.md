---
description: Implement feature with TDD approach
---
# Test-Driven Development (TDD) Workflow

Follow the Red-Green-Refactor cycle for implementing features.

## Steps

1. **Red Phase - write_to_file Failing Test**
   - Create test file in `src/__tests__/` or alongside the component
   - Test the expected behavior, not implementation
   - Run tests to confirm they fail

2. **Green Phase - Make Tests Pass**
   - Implement minimal code to pass the test
   - Focus on functionality, not perfection
   - Run tests to confirm they pass

3. **Refactor Phase - Improve Code**
   - Apply Clean Architecture principles
   - Extract interfaces (ports)
   - Implement proper dependency injection
   - Ensure SOLID compliance
   - Run tests to ensure they still pass

## Test Structure

```typescript
describe('FeatureName', () => {
  describe('when doing X', () => {
    it('should return Y', () => {
      // Arrange
      // Act
      // Assert
    });
  });
});
```

## Key Principles

- Tests should be fast and isolated
- Each test should have one assertion
- Use meaningful test descriptions
- Mock external dependencies
- Test behavior, not implementation
