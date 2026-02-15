<!--
  Sync Impact Report
  ==================
  Version change: 0.0.0 → 1.0.0
  Modified principles: N/A (initial ratification)
  Added sections:
    - Core Principles: Code Quality First, User Experience Consistency,
      Performance Requirements
    - Quality Gates
    - Development Standards
    - Governance
  Removed sections: N/A
  Templates requiring updates:
    - .specify/templates/plan-template.md ✅ compatible (Constitution Check
      section already dynamic)
    - .specify/templates/spec-template.md ✅ compatible (success criteria
      align with performance/UX principles)
    - .specify/templates/tasks-template.md ✅ compatible (Polish phase
      covers performance and code quality)
  Follow-up TODOs: None
-->

# Scratch Kalai Constitution

## Core Principles

### I. Code Quality First (NON-NEGOTIABLE)

- Every module MUST have clear, single-responsibility boundaries.
  Functions and classes MUST do one thing well.
- All public interfaces MUST include type annotations or type
  definitions. Untyped public APIs are not permitted.
- Code MUST pass static analysis (linting, formatting, type checking)
  with zero warnings before merge. Suppressions MUST include an
  inline justification comment.
- Dead code, unused imports, and commented-out code MUST be removed
  before merge — version control serves as the archive.
- Naming MUST be descriptive and consistent: variables describe data,
  functions describe actions, booleans read as predicates
  (e.g., `isValid`, `hasAccess`).
- Cyclomatic complexity per function MUST NOT exceed 10. Functions
  exceeding this threshold MUST be decomposed.

**Rationale**: Strict code quality reduces defect density, lowers
onboarding cost for new contributors, and prevents technical debt
from compounding across iterations.

### II. User Experience Consistency

- All user-facing interfaces MUST follow a single, documented design
  system or style guide. Deviations require explicit approval and
  documentation of the rationale.
- Interaction patterns (navigation, form behavior, error display,
  loading states) MUST be uniform across all features and platforms.
  A user who learns one flow MUST be able to predict behavior in
  another.
- Error messages MUST be human-readable, actionable, and
  non-technical. Every error state MUST provide a clear next step
  for the user.
- Accessibility MUST be treated as a baseline requirement, not a
  feature. All interactive elements MUST be keyboard-navigable and
  screen-reader compatible (WCAG 2.1 AA minimum).
- Content tone, terminology, and microcopy MUST be consistent.
  A shared glossary of user-facing terms MUST be maintained and
  referenced during implementation.

**Rationale**: Consistency builds user trust and reduces cognitive
load. Predictable interfaces lower support burden and increase
task-completion rates.


## Quality Gates

All code changes MUST pass through the following gates before merge:

1. **Static Analysis**: Zero linting errors, zero type-check errors,
   formatting verified by automated tooling.
2. **Accessibility Check**: UI changes MUST pass automated
   accessibility scanning and manual keyboard-navigation verification.

## Development Standards

- **Dependency Management**: New dependencies MUST be reviewed for
  maintenance status, license compatibility, and bundle-size impact.
  Dependencies with no release in the past 12 months MUST be flagged.
- **Documentation**: Every public module MUST include a doc comment
  explaining purpose, inputs, outputs, and side effects. README
  files MUST be kept current with architectural changes.
- **Branching & Commits**: Commits MUST be atomic and descriptive.
  Each commit MUST represent a single logical change. Commit messages
  MUST follow the Conventional Commits specification.
- **Configuration**: All environment-specific values MUST be
  externalized via configuration. Hard-coded secrets, URLs, or
  feature flags are not permitted in source code.

## Governance

This constitution is the highest-authority document for the
Scratch Kalai project. All development practices, code reviews,
and architectural decisions MUST comply with the principles defined
above.

- **Amendment Process**: Any change to this constitution MUST be
  proposed via pull request with a clear rationale. Amendments
  require review and approval before merge. Each amendment MUST
  include a migration plan for existing code that becomes
  non-compliant.
- **Versioning**: The constitution follows semantic versioning
  (MAJOR.MINOR.PATCH). MAJOR for principle removals or redefinitions,
  MINOR for new principles or material expansions, PATCH for
  clarifications and wording fixes.
- **Compliance Review**: All pull requests and code reviews MUST
  verify compliance with this constitution. Non-compliance MUST be
  flagged and resolved before merge. Exceptions MUST be documented
  inline with justification.
- **Periodic Review**: The constitution MUST be reviewed at least
  once per quarter to ensure principles remain aligned with project
  goals and team capabilities.

**Version**: 1.0.0 | **Ratified**: 2026-02-13 | **Last Amended**: 2026-02-13
