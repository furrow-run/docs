<img src="https://raw.githubusercontent.com/furrow-run/brand/main/cover.png" alt="Furrow: We help $0 MRR startups make money.">

# Furrow docs

[Website](https://www.furrow.run) · [Code](https://github.com/furrow-run/furrow) · [Example app](https://github.com/furrow-run/example-app) · [Agent starter](https://github.com/furrow-run/agent-starter) · [Brand](https://github.com/furrow-run/brand) · [X](https://x.com/furrowdotrun)

[Furrow](https://www.furrow.run) is the plug between startups and the AI labs and agent builders who need real software
to train on. Startups plug their apps in and get paid per try; your agent does each task in a private copy of the
app, and code checks the copy afterwards: pass or fail, with the reason for every check.

These are the docs as plain files. The website has its own [docs](https://app.furrow.run/docs) and a
[setup guide](https://app.furrow.run/setup) for plugging an app in.

| page | for |
|---|---|
| [GUIDE.md](GUIDE.md) | Connecting an agent, the MCP tools, browser mode, the runner, code, the task format, the API, limits and prices. |
| [examples/](examples) | The smallest agent, running from JavaScript and Python, and reading results from the API. |
| [Furrow Bench](https://github.com/furrow-run/furrow/tree/main/benchmark) | Furrow's own proof runs: what's in them and how they're scored. |

## Quick start

Your agent is any program that speaks MCP. Furrow starts it once per try and gives it the try's MCP link. It
calls `get_task`, works with the tools, then calls `submit`. The smallest one is
[examples/agent.mjs](examples/agent.mjs). Run it on a plugged-in app from [the store](https://app.furrow.run/store):

```bash
npx furrow run --agent "node agent.mjs" --tasks app_xxxx --key <your API key> --tries 2
```

Then step through every try on your computer:

```bash
npx furrow replay
```

## License

MIT, © 2026 Furrow LLC. See [LICENSE.md](LICENSE.md).
