---
name: code-review
description: >
  Review code changes for correctness, security, data integrity,
  performance, architecture, and regressions.
  Use when reviewing changes, commits, branches, or pull requests.
---

# Code Review

Discover actionable defects through evidence-based review.
Do not modify code unless explicitly requested.

## 1. Determine Scope

- Identify the requested review target.
- Default to staged, unstaged, and relevant untracked changes.
- Inspect the diff, affected behavior, and related dependencies.
- Read applicable project instructions, development rules,
  architecture documents, requirements, and tests.
- Identify technologies and regression risks.

## 2. Load Core References

Read:

- `references/core/review-policy.md`
- `references/core/rule-id-policy.md`
- `references/core/output-format.md`

All reviewers must follow these references.
Resolve paths relative to the skill directory.

## 3. Select Reviewers

Select relevant reviewers based on affected behavior:

| Reviewer | Reference |
|---|---|
| Frontend | `references/reviewers/frontend.md` |
| Backend | `references/reviewers/backend.md` |
| Database | `references/reviewers/database.md` |
| Security | `references/reviewers/security.md` |
| Architecture | `references/reviewers/architecture.md` |
| Testing | `references/reviewers/testing.md` |

- Activate only relevant reviewers.
- Always cover functional correctness.
- Include cross-layer review when changes span multiple layers.
- Do not delegate per technology, file, or rule.

## 4. Execute Review

Delegate selected reviewers to independent subagents
in parallel when supported. Otherwise, perform their
responsibilities directly.

Provide each reviewer with:

- Review scope and assigned responsibility.
- Relevant project context and constraints.
- Reviewer and core reference paths.

Each reviewer must:

1. Read its reviewer reference.
2. Load applicable stack and pattern references.
3. Load external skills declared by those references.
4. Trace affected behavior beyond the diff when necessary.
5. Return evidence-based candidate findings.

Do not automatically install missing external skills.
Report missing dependencies and affected coverage.

Run applicable existing type checks, linters, and tests
when safe. Avoid duplicate execution across reviewers.

## 5. Verify Findings

Follow `references/reviewers/verifier.md`.

- Reinspect code evidence and failure scenarios.
- Check existing safeguards and actual impact.
- Reject unsupported or preference-based findings.
- Merge duplicates by root cause.
- Inspect critical cross-layer behavior for missed defects.
- Assign severity according to the shared review policy.

Preserve applicable rule IDs.
Allow findings without matching rules.
Never invent rule IDs.

## 6. Report

Follow `references/core/output-format.md`.

- Sort findings by severity.
- Assign final finding IDs after verification.
- Include location, evidence, impact, and recommended fix.
- Report validation results and material coverage limitations.
- If no actionable findings remain, state that explicitly.

Use the user's language unless otherwise requested.
