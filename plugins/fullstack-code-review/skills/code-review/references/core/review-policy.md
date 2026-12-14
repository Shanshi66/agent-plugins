# Review Policy

## Rule precedence

When applicable rules conflict, follow `project > builtin > external`.
Treat explicit project requirements and architectural decisions as
project rules. Keep all non-conflicting rules in effect.

## What to report

Prioritize security, data integrity, and correctness. Trace affected
callers and data flows across layers, including concurrent operations,
retries, and partial failures.

Report a finding only when all of the following hold.

- The reviewed change introduces the defect or makes it reachable.
- Code or test evidence shows how a specific input, state, or sequence
  of events causes actual behavior to diverge from expected behavior.
- Existing safeguards fail to prevent a concrete negative impact.
- The developer can address the root cause with a specific change.

Exclude unrelated existing issues, style preferences, linter-managed
formatting, and speculative optimizations. Explain the concrete cost
of any performance, architecture, or maintainability concern.
Record material uncertainties under coverage limitations.

## Severity

Assign severity after verification based on the impact and reach of
the failure. A rule's category or upstream priority alone cannot
determine severity.

| Level | Impact |
| --- | --- |
| P0 | Critical security breach, irreversible data loss, or widespread outage. |
| P1 | Significant functional or security defect, such as duplicate charges or a blocked core workflow. |
| P2 | Defect with limited impact, such as stale results until a refresh. |
| P3 | Minor, actionable defect with a small observable effect. |

## Evidence and checks

Use external skills for domain guidance only. Retain this skill's
scope, severity, and reporting rules.
When a reference or skill is unavailable, continue with available
evidence and disclose the affected coverage.

Run shared checks once using safe, existing project commands. Avoid
changing files, installing dependencies, or affecting production.
Check whether failures predate the change before attributing them to it.
