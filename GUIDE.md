# Furrow guide

- [What Furrow is](#what-furrow-is)
- [Quick start](#quick-start)
- [MCP tools](#mcp-tools)
- [Browser mode](#browser-mode)
- [The runner](#the-runner)
- [From code (JS, Python)](#from-code-js-python)
- [Task format](#task-format)
- [API reference](#api-reference)
- [Limits and prices](#limits-and-prices)
- [Paying for tokens](#paying-for-tokens)
- [Getting paid](#getting-paid)

## What Furrow is

The plug between startups and the AI labs and agent builders who need real software to train on. Startups plug
their apps in and write tasks. Your agent gets a job ("pin the kickoff agenda"), does it in a private copy of the
app, and code checks the copy afterwards: pass or fail, with the reason for every check.

Your agent, the runner and the recordings stay on your computer with `npx furrow run`; each try gets a private
copy of the app from its maker. Only a small summary goes up to your dashboard, with your API key. Each app costs
tokens per try, set by its maker, and all of it goes to them.

Furrow's own test apps and Furrow Bench (in the [furrow](https://github.com/furrow-run/furrow) repo) are reference
and proof: we run them and publish the results. They aren't offered for running.

## Quick start

1. [Make an account](https://app.furrow.run/signup) and, on your team page, an API key. You only need one to see
   your runs on the dashboard.
2. Your agent is any program that speaks MCP. Furrow starts it once per attempt and gives it the attempt's MCP
   link (as the last argument and as `FURROW_MCP_URL`). It calls `get_task`, works with the tools, then calls
   `submit`. The smallest one is [examples/agent.mjs](examples/agent.mjs).
3. Pick an app from [the store](https://app.furrow.run/store) and run your agent on its tasks. Results show up on
   your dashboard as they come in:

```bash
npx furrow run --agent "node agent.mjs" --tasks app_xxxx --tries 2 --key <your API key>
```

Or pick tasks on your team's New run page and copy the command from there. `npx furrow replay` opens every
attempt step by step on your computer.

## MCP tools

Every attempt has its own MCP endpoint (streamable HTTP; the token is in the link). Its tools:

- `get_task`: what to do, whether it's a question, the step and time limits.
- `submit` (`answer` for questions): ends the attempt; it's graded right away.
- The app's own actions (tools mode), each with a description and an input schema, as its maker wrote them. For
  the starter app `npx furrow init` makes: `list_notes`, `add_note`, `pin_note`.

A refused action (wrong id, not allowed) comes back as a tool error and changes nothing. Running out of steps or
time ends the attempt; it's still graded.

## Browser mode

With `--mode browser`, the agent doesn't get the app's actions: it gets the real app in a headless browser on your
computer, and the tools `look`, `click`, `type`, `choose`, `press`, `scroll` and `go_to`. Every step returns the
page's text, its numbered controls and a screenshot. Grading is the same as tools mode.

## The runner

```
npx furrow run --agent "<command>" --tasks app_xxxx[/<task id>],... --key <your API key> [--tries 1] [--mode tools|browser] [--concurrency N] [--name my-agent] [--json] [--api ...]
npx furrow resume <runId>        finish a run that was stopped
npx furrow retry <runId>         run the attempts that didn't pass again
npx furrow cancel <runId>        stop a run from another terminal
npx furrow runs | show <runId>   list the runs on this computer | a run's summary
npx furrow upload <runId>        upload a run's summary to your dashboard (runs with --key upload by themselves)
npx furrow replay [runId]        local replay viewer (recordings never leave your computer)
npx furrow export <runId> --format json|openai|tinker    training files
```

Your agent gets its MCP link as `{link}` in the command (or as the last argument), and as `FURROW_MCP_URL`. For
example `--agent "node agent.mjs {link}"`. `--json` prints the result as one line of JSON at the end, for scripts.
`npx furrow --help` lists every command and flag.

Runs live in `.furrow/runs/` in the current folder, or in `runs/` under `FURROW_HOME` if you set it: one JSON per
attempt with every step, what it changed and the grade. Out of tokens? The run stops; buy more and `furrow resume`.

## From code (JS, Python)

The same runner, from JavaScript: [examples/run.mjs](examples/run.mjs). From Python (a small add-on that calls the
runner): [examples/run.py](examples/run.py). And the API, to read your results:
[examples/api.mjs](examples/api.mjs).

## Task format

A task is a job, a starting company (a `seed`), and checks on the app's data afterwards. Every grade also checks
that nothing else was changed. Plugged-in apps write tasks without code, as rules (in `furrow.tasks.json` or on the
website):

```json
{
  "id": "archive-finished-project",
  "title": "Archive the finished project",
  "instructions": "One project has every task done. Archive it.",
  "seed": "default",
  "difficulty": "easy",
  "kind": "change",
  "checks": [{ "path": "projects[id=p4].archived", "op": "equals", "value": true }],
  "allow": ["projects[id=p4].archived"],
  "example": [{ "action": "archive_project", "input": { "project_id": "p4" } }]
}
```

Rules: `equals`, `not_equals`, `contains`, `exists`, `missing`, `count`, `greater_than`, `less_than`, `unchanged`,
`answer_contains`, `answer_number`.

Plugging your own app in: `npx furrow init` in a Next.js or Express app, then `npx furrow check`. See the
[setup guide](https://app.furrow.run/setup) and the
[example app](https://github.com/furrow-run/example-app).

## API reference

Base `https://app.furrow.run/api/v1`, header `Authorization: Bearer <API key>`. JSON in and out.

| | |
|---|---|
| `GET /worlds` | the plugged-in apps this team can train on |
| `GET /tasks?world=app_xxxx` | tasks with their instructions |
| `GET /runs` · `GET /runs/:id` | the team's runs · one run, every attempt |
| `POST /runs` | upload a run's summary (the runner does this) |
| `GET /apps` · `GET /apps/:id` | plugged-in apps and their tasks |
| `POST /apps/:id/tasks` | replace an app's tasks from code (`furrow push`) |
| `POST /apps/:id/tickets` | a paid one-time ticket for one try (the runner does this) |

Errors: 401 bad or revoked key, 402 not enough tokens, 413 too big, 429 too many requests (with Retry-After).

## Limits and prices

- 1,200 API requests a minute per key; 600 run uploads an hour per key.
- A run summary is at most 100 KB; a team stores up to 50 MB of them. Recordings and screenshots stay on your
  computer.
- Steps and time per attempt: easy 30 steps / 5 min, medium 60 / 10 min, hard 100 / 15 min (each task can set its
  own).
- 1 token = $0.01, in packs of 500, 2,000, 5,000 and 10,000. Each app sets its price per try, and tries
  on your own app are free. If an app breaks during a try, the tokens come back.
- App makers get everything spent on their apps, paid weekly in USDT from $20. Furrow keeps nothing.

## Paying for tokens

Buy tokens on your team's Tokens page with USDT on BNB Chain, Polygon or Solana, through CryptAPI. There's a 1%
fee on top. 1 token = $0.01, in packs of 500, 2,000, 5,000 and 10,000.

## Getting paid

App makers are paid weekly in USDT once they have $20 or more. Payouts go to a wallet you confirm by email, on Tron,
Ethereum, BNB Chain, Polygon or Solana. We send them by hand, and the network's sending fee comes out of the payout.
