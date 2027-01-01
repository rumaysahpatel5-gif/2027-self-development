# 02 Build

Write the code for the approved plan. The `builder` subagent does this, and the main model reviews it.

## Inputs

| Source | File | Section | Why |
|---|---|---|---|
| Step 1 | `../01-plan/output/[change]-plan.md` | Full file | What to build |
| Code | `../../index.html` | Only the parts the plan names | The app |
| Sample data | `../../demo.js` | Full file | Only if the change needs new sample data |

## Process

1. Make only the changes in the plan, in the style of the code around them.
2. If the plan turns out to be wrong, stop and go back to step 1.
3. Main model: read the diff against the plan before moving on.

## Audit

| Check | Passes when |
|---|---|
| Private data | `DS` and `VIEW` still hold placeholders |
| Saved data | Existing Notion rows and saved settings still load |
| Demo mode | New features also work with `demo.js` |

## Outputs

| Artifact | Location |
|---|---|
| Code | `../../index.html`, `../../demo.js` |
| What changed | `output/[change]-build.md` |
