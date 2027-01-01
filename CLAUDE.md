# 2027 Self Development

A planner in one HTML file that runs in Claude and saves to Notion. No framework, no build step.

The main model plans and reviews. It delegates building (writing code) to the `builder` subagent and small jobs to the `helper` subagent.

## What to read

For a change to the planner, read `CONTEXT.md`. It sends you to one step. Read only what that step lists.
For a question, read only the file that answers it:

| Question about | Read |
|---|---|
| What the planner does | `README.md` |
| Connecting Notion, database columns | `SETUP.md` |
| The evening notification | `evening-reminder.md` |
| How something works in code | Search `index.html`, then read that part. It is about 140 KB, so never load it whole. |
| Sample data | `demo.js` |

## Rules

- This repo is public. Never commit real Notion IDs, journal text or personal details. `DS` and `VIEW` in `index.html` keep their placeholders.
- Keep `index.html` and `demo.js` in the same folder. The page loads `demo.js` by name.
- Never push without the user's approval.

## Keyword

`status`: list each `stages/*/output/` folder. A step is done for a change when its output file exists.
