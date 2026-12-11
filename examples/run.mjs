// Run your agent from code (Node 22+): npm install furrow
// Everything runs on this computer; the summary goes to your team's dashboard.
import { run } from "furrow";

const result = await run({
  agent: process.env.FURROW_AGENT ?? "python my_agent.py",
  // a plugged-in app from the store (its id is on its store page), all its tasks or "app_xxxx/<task id>"
  tasks: [process.env.FURROW_APP ?? "app_xxxx"],
  tries: 2,
  name: "my-agent",
  key: process.env.FURROW_API_KEY,
  api: process.env.FURROW_API,
});

console.log(`${result.run.id}: ${result.summary.passed}/${result.summary.done} passed`);
