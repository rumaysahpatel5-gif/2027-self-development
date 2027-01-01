# 04 Publish

Update the guides, then push.

## Inputs

| Source | File | Section | Why |
|---|---|---|---|
| Step 3 | `../03-check/output/[change]-check.md` | Full file | Confirms it works |
| Guides | `../../README.md`, `../../SETUP.md`, `../../evening-reminder.md` | Parts about this change | Keep them true |

## Process

1. Update any guide the change makes wrong. If Notion columns changed, update `SETUP.md`.
2. Replace a screenshot only if that screen looks different. Use demo data only.
3. Search the diff for Notion IDs, emails and personal details.
4. **Stop.** Show the user what will be public and wait for approval.
5. Commit and push.

## Outputs

| Artifact | Location |
|---|---|
| Updated guides | `../../` |
| What was published | `output/[change]-published.md` |
