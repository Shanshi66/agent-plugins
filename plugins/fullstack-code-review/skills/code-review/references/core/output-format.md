# Output Format

## Reviewer handoff

Return concise candidate findings and coverage only. For each candidate,
provide the following fields. Leave final numbering to the orchestrator.

| Field | Content |
| --- | --- |
| `title` | Specific defect and affected behavior |
| `location` | Repository-relative file path and smallest relevant line range |
| `ruleIds` | Applicable rule IDs, or `[]` |
| `evidence` | Code or test evidence explaining the root cause |
| `failureScenario` | Trigger, expected behavior, and actual result |
| `impact` | Who or what is affected and how |
| `recommendation` | Targeted fix for the root cause |

Include coverage even when there are no candidates.

## Final report

Use the user's preferred language and preserve technical identifiers.
Lead with verified findings. After merging duplicates, sort from P0
to P3, then number sequentially from `F-001` within this report.
Omit the rules line when no rule applies.

```markdown
### [P1] F-001 — <title>
`<path>:<start>-<end>`

- **Rules** <rule IDs>
- **Evidence** <root cause and supporting code or test>
- **Scenario** <trigger, expected behavior, actual result>
- **Impact** <consequence>
- **Fix** <recommended change>
```

If no findings remain, state that no actionable findings were identified
within the reviewed scope. Avoid implying that unreviewed behavior is safe.

## Coverage

End with a short summary of the following.

- **Scope** Target, responsibilities covered, and external skills used.
- **Validation** Checks passed, failed, or skipped. Give reasons for
  skipped checks and distinguish known pre-existing failures.
- **Limitations** Missing dependencies, unverified assumptions, and
  the specific behavior left unchecked. Omit this line if none apply.
