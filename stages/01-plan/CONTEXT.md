# 01 Plan

Turn an idea or a bug into a short plan.

## Inputs

| Source | File | Section | Why |
|---|---|---|---|
| User | Chat | The request | What they want |
| Guide | `../../README.md` | "What it does" | How it works today |
| Code | `../../index.html` | Only the parts a search finds | What must change |
| Guide | `../../SETUP.md` | "1. Create the databases" | Only if Notion columns are involved |

## Process

1. Say what will be different for the user, in one or two sentences.
2. Find the code it touches, and everything that depends on it.
3. List the changes, any new Notion column, and what could go wrong with data already saved.
4. List the checks that will prove it works.
5. **Stop.** Show the plan and wait for the user's approval.

## Outputs

| Artifact | Location |
|---|---|
| Plan | `output/[change]-plan.md` |
