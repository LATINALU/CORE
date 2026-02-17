---
name: security-audit
description: Run security audit to detect vulnerabilities in dependencies and code
category: security
tags: [security, audit, vulnerabilities, npm-audit, OWASP]
author: claude-code-templates
version: 1.0.0
---

# Security Audit Command

Run comprehensive security audit on dependencies and code.

## Usage

```bash
# Run dependency audit
/security-audit

# Run with detailed report
/security-audit --detailed

# Check for specific vulnerabilities
/security-audit --severity=high

# Generate SARIF report
/security-audit --format=sarif

# Update dependencies
/security-audit --fix
```

## Checks Performed

### Dependencies
- npm audit for known vulnerabilities
- Outdated package versions
- License compliance
- Unused dependencies

### Code Security
- SQL injection patterns
- XSS vulnerabilities
- Hardcoded secrets
- Insecure cryptographic usage

## Output Example

```
Vulnerability Report:
======================
High: 2
- package-a@1.0.0 (CVE-2024-1234)
- package-b@2.1.0 (CVE-2024-5678)

Medium: 5
- package-c@3.0.0 (CVE-2024-9012)
...

Recommendations:
- Run `npm audit fix` to auto-fix
- Update to latest versions
- Consider alternative packages
```

## Best Practices

- Run security audit weekly
- Address high severity immediately
- Keep dependencies updated
- Use lockfiles for reproducibility
- Monitor for new vulnerabilities
