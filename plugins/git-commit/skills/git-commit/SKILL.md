---
name: git-commit
description: Create Git commits from the current working tree with Chinese commit messages by default. Use when the user asks to commit changes, split unrelated work into separate commits, check commitlint or repository conventions, stage specific files or hunks, or verify commits while preserving the user's work.
---

# Git Commit

Create a commit only when the user asks for one. Discussing, referencing, or editing this skill does not authorize a commit.

## Workflow

1. Check the repository's commit conventions.
   - Look for `commitlint.config.*`, `.commitlintrc*`, package scripts, and repository documentation.
   - Identify allowed types, subject rules, length limits, and language requirements.
   - If the repository has no conventions, use Conventional Commits with a concise imperative subject.

2. Inspect the working tree before staging.
   - Run `git status --short`, then inspect `git diff --stat` and `git diff -- <path>`.
   - If changes are already staged, inspect `git diff --cached`. Preserve those changes and exclude them from the commit unless the request explicitly includes them.
   - Do not revert, discard, or restage unrelated changes without explicit permission.

3. Group changes by purpose.
   - Keep changes that implement one behavior or maintenance task together, regardless of file count.
   - Split independent features, fixes, app or package changes, migrations, generated files, and formatting changes into separate commits.
   - When a file contains unrelated changes, use `git add -p` or another precise staging method to select only the relevant hunks.

4. Validate each commit before creating it.
   - Check `git diff --cached --stat` and `git diff --cached` to verify the staged changes.
   - Run relevant tests, type checks, linters, or formatting checks when feasible.
   - If a check is unavailable or too expensive to run, explain what you skipped and why in the final response.

5. Write a specific commit message.
   - Write the subject and body in Chinese by default. Use another language only when the user explicitly requests it or the repository requires it.
   - Follow the repository's rules for commit types and length limits.
   - Separate the subject from the required body with a blank line. Start each body item with `- `.
   - Use separate bullets for distinct behavior, configuration, migration, or test changes. Use a single bullet only when it fully describes the change.
   - Describe concrete outcomes or implementation changes. Avoid lists of filenames and vague phrases such as "update files" or "fix issues".

   Example for a repository that requires English

   ```text
   fix: prevent duplicate generation after saving

   - Stop save events from bubbling to the generation form
   - Add a DOM regression test and include it in the test command
   ```

6. Create and verify each commit.
   - Pass the subject and body separately, as in `git commit -m "<subject>" -m $'- <item 1>\n- <item 2>'`.
   - Run `git status --short` after each commit before moving to the next group.
   - Run `git show -s --format=full HEAD` to confirm that Git recorded the intended subject and all body items.
   - Report each commit's hash, subject, and body items. Summarize the checks performed and any remaining uncommitted changes.

## Safety

- Do not run destructive commands such as `git reset --hard`, `git checkout --`, or `git clean` unless the user explicitly requests the specific operation.
- Inform the user before including secrets, credentials, local environment files, or unrelated generated artifacts in a commit.
- Do not amend existing commits, merge, rebase, or push unless the user asks.
- Create a branch only when the user requests one or the repository requires it.
