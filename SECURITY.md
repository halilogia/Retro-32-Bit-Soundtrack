# Security Policy

## Supported Versions

| Version | Supported |
| :--- | :--- |
| 2.1.x | Yes |
| < 2.1 | No |

## Reporting a Vulnerability

Please **do not open a public issue** for security vulnerabilities.

Report privately through GitHub Security Advisories:

<https://github.com/halilogia/Retro-32-Bit-Soundtrack/security/advisories/new>

Include the affected version or commit, steps to reproduce, impact, and any suggested fix. You can expect an initial acknowledgment within a few days; please allow time for a fix and coordinated disclosure before publishing details.

## Scope

Retro 32-Bit Soundtrack is a static browser app with a service worker and zero runtime dependencies. Relevant reports include:

- cross-site scripting through generated or imported project data,
- service worker cache poisoning or stale-cache issues that expose unintended content,
- unsafe file handling in the Node.js build and check scripts,
- accidental secret exposure in repository files or workflows.

General bugs and feature requests belong in the public issue tracker.
