# React

## External Rules

Load the relevant `SKILL.md` and read only the rules that apply to the change.
Resolve rule files relative to the provider's directory.

| Scope | Skill | Rule namespace |
| --- | --- | --- |
| React and Next.js rendering, data fetching, and bundle performance | `provider/vercel-react-best-practices/SKILL.md` | `vercel-react-best-practices` |
| Component APIs, composition, and shared state | `provider/vercel-composition-patterns/SKILL.md` | `vercel-composition-patterns` |

Preserve upstream IDs, e.g. `external/vercel-react-best-practices/async-parallel`.

## Built-in Rules

### `builtin/react/state-identity`

Switch records, reorder a list, or reopen a form. Follow keys and
component positions to determine which state is reused or discarded.
Show the draft, selection, or submitted value that belongs to the
wrong record.

### `builtin/react/effect-lifetime`

Trace values captured by an effect or callback across a render,
dependency change, and cleanup. Check whether an old subscription or
response can still change the current view. Separate development-only
replays from duplicate effects reachable in the deployed application.
