# Rule ID Policy

A rule ID identifies a reusable check across reviews. A finding ID
identifies one verified defect within a single report.

## Rule sources

Use `<source>/<namespace>/<rule-name>`. The only valid sources are
`builtin`, `project`, and `external`.

| Source | Namespace | Example |
| --- | --- | --- |
| `builtin` | Rule domain | `builtin/react/state-identity` |
| `project` | Rule domain | `project/monorepo/package-boundaries` |
| `external` | Skill name or another stable identifier for the external rule set | `external/react-best-practices/async-parallel` |

For built-in and project rules, never use the project name as the namespace.
Choose descriptive lowercase kebab-case names for new rules.

For external rules, declare the namespace in the consuming stack or
pattern and preserve the upstream ID as `<rule-name>`.

When an external rule lacks an ID, use a stable rule file path relative
to its rules directory without the extension, or an explicit mapping
in the consuming reference. If neither is available, cite the skill
and section in the evidence and omit the ID. Never invent IDs.

## Stability

- Keep IDs stable across moves, reordering, and reviewer changes.
  Maintain aliases for upstream renames. Never reuse retired IDs.
- Keep severity and version information outside IDs. Record known
  provider versions separately.
- Preserve upstream IDs for adaptations. Declare overrides explicitly.
  Give independent extensions their own `builtin` IDs when authoring rules.

## Findings

A finding can match zero or more rules. Keep verified defects even
when `ruleIds` is empty. Merge findings with the same root cause and
retain all distinct applicable IDs. Separate defects can share a rule.
