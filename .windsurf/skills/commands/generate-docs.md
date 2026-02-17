---
name: generate-docs
description: Generate API documentation from code comments and types
category: documentation
tags: [documentation, api, swagger, openapi, typedoc]
author: claude-code-templates
version: 1.0.0
---

# Generate Documentation Command

Generate API documentation from code comments and type definitions.

## Usage

```bash
# Generate all docs
/generate-docs

# Generate OpenAPI spec
/generate-docs --format=openapi

# Generate TypeDoc
/generate-docs --format=typedoc

# Output to specific directory
/generate-docs --output=docs/api

# Watch mode
/generate-docs --watch
```

## Configuration

```json
{
  "outputDir": "docs",
  "formats": ["openapi", "markdown", "html"],
  "include": ["**/*.ts", "**/*.js"],
  "exclude": ["node_modules", "dist", "*.test.ts"],
  "openapi": {
    "title": "API Documentation",
    "version": "1.0.0",
    "servers": [{ "url": "http://localhost:3000" }]
  }
}
```

## Best Practices

- Document all public APIs
- Include examples in docstrings
- Use consistent formatting
- Update docs with code changes
