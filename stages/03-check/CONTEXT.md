# 03 Check

Test the change in a real browser, in demo mode.

## Inputs

| Source | File | Section | Why |
|---|---|---|---|
| Step 1 | `../01-plan/output/[change]-plan.md` | The checks | What must work |
| Step 2 | `../02-build/output/[change]-build.md` | Full file | What changed |

## Process

1. Open `../../index.html` in a browser. Outside Claude it starts in demo mode.
2. Run every check in the plan, at computer and phone width.
3. Open each tab once and look for errors in the browser console.
4. If something fails, go back to step 2.

Demo mode cannot test Notion, dictation or Claude's replies. List those as not tested.

## Outputs

| Artifact | Location |
|---|---|
| Results: passed, failed, not tested | `output/[change]-check.md` |
