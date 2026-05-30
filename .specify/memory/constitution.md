<!--
  Sync Impact Report
  ==================
  Version change: (template) → 1.0.0
  Bump rationale: Initial constitution — all placeholders filled with concrete values.
  Modified principles:
    - [PRINCIPLE_1_NAME] → I. Spec-Driven Development
    - [PRINCIPLE_2_NAME] → II. Test-First (NON-NEGOTIABLE)
    - [PRINCIPLE_3_NAME] → III. Independent User Stories
    - [PRINCIPLE_4_NAME] → IV. Design Before Code
    - [PRINCIPLE_5_NAME] → V. Continuous Validation
  Modified sections:
    - [SECTION_2_NAME] → Development Workflow
    - [SECTION_3_NAME] → Quality Standards
    - [GOVERNANCE_RULES] → (filled with concrete rules)
  Added sections: None
  Removed sections: None
  Templates requiring updates:
    - ✅ .specify/templates/plan-template.md (no changes needed — Constitution Check section is generic)
    - ✅ .specify/templates/spec-template.md (no changes needed)
    - ✅ .specify/templates/tasks-template.md (no changes needed)
    - ✅ .specify/templates/checklist-template.md (no changes needed)
    - ✅ .opencode/commands/ (all command files use generic agent references; no CLAUDE-specific names found)
    - ✅ AGENTS.md (no constitution references to update)
  Follow-up TODOs: None
-->

# Task Board OpenCode Constitution

## Core Principles

### I. Spec-Driven Development

Every feature MUST begin with a specification document. No code is written
without an approved spec at `.specify/`. Specs define user stories,
requirements, and success criteria in technology-agnostic terms. The spec
MUST be completed and reviewed before any planning or implementation begins.

Rationale: Ensures every feature delivers measurable user value and prevents
wasted effort on misunderstood requirements.

### II. Test-First (NON-NEGOTIABLE)

Tests MUST be written and approved before implementation begins. The
Red-Green-Refactor cycle is strictly enforced: write a failing test (Red),
implement the minimum code to pass (Green), then refactor safely (Refactor).
Tests MUST be independently runnable and deterministic.

Rationale: Guarantees test coverage, validates requirements, and enables
safe refactoring throughout the project lifecycle.

### III. Independent User Stories

Every user story MUST be independently testable and deliverable as a
standalone increment. Features follow MVP-first delivery in priority order
(P1 → P2 → P3). Each story MUST produce a viable increment that can be
demonstrated and deployed without requiring lower-priority stories.

Rationale: Enables incremental delivery, early feedback, and the ability to
ship value at any checkpoint.

### IV. Design Before Code

Data models, interface contracts, and technical plans MUST be documented
before implementation begins. Architecture decisions MUST be explicitly
justified with alternatives considered. Plans MUST be captured in plan.md
and design artifacts stored alongside specs.

Rationale: Prevents costly rework by validating design decisions before
code is written, and ensures architectural coherence across features.

### V. Continuous Validation

Constitution compliance MUST be verified at every phase gate — spec,
plan, tasks, and review. Complexity MUST be justified when it exceeds
established baselines. Breaking changes MUST be versioned according to
semantic versioning and documented with a migration plan.

Rationale: Catches drift early, enforces discipline, and maintains project
health across all phases of development.

## Development Workflow

Feature development follows a strict lifecycle:
- **Spec**: Define user stories, requirements, and success criteria
- **Plan**: Design data models, contracts, and technical approach
- **Tasks**: Break work into independently implementable tasks
- **Implement**: Code following Test-First discipline
- **Verify**: Validate against spec acceptance criteria and constitution

Constitution compliance MUST be verified at every gate. All artifacts
MUST be committed and version-tracked. Breaking changes require explicit
documentation and a migration plan.

## Quality Standards

- All code MUST have passing tests before merge
- Integration tests are REQUIRED for cross-contract or inter-service changes
- Code review is REQUIRED for every merge
- Documentation MUST be kept in sync with implementation
- Unjustified complexity is a blocking quality violation

## Governance

The Constitution is the single source of truth for project governance and
supersedes all other practices where conflicts arise.

**Amendment procedure**:
1. Document the proposed change with rationale
2. Assess version impact per semantic versioning rules
3. Update this file and propagate changes to all dependent templates
4. Commit the amendment with a summary of changes

**Versioning policy**:
- MAJOR: Backward incompatible governance/principle removals or redefinitions
- MINOR: New principle/section added or materially expanded guidance
- PATCH: Clarifications, wording, typo fixes, non-semantic refinements

**Compliance review**: Every spec, plan, and code review gate MUST include a
constitution compliance check. Violations must be documented and justified
or the gate fails.

**Version**: 1.0.0 | **Ratified**: 2026-05-30 | **Last Amended**: 2026-05-30
