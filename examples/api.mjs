// Read your team's data with the Furrow API (Node 18+, no packages needed).
// FURROW_API_KEY: a key from your team page. FURROW_API: the Furrow website.
const API = process.env.FURROW_API ?? "https://app.furrow.run";
const KEY = process.env.FURROW_API_KEY;

async function get(path) {
  const res = await fetch(`${API}/api/v1${path}`, { headers: { Authorization: `Bearer ${KEY}` } });
  if (!res.ok) throw new Error(`${path}: ${res.status} ${(await res.json()).error}`);
  return res.json();
}

// GET /worlds: the plugged-in apps your team can train on.
const { worlds } = await get("/worlds");
const apps = worlds.filter((w) => w.kind === "app");
console.log("Apps:", apps.map((w) => `${w.id} (${w.priceTokens} tokens a try)`).join(", ") || "none yet");

const app = process.env.FURROW_APP ?? apps[0]?.id;
if (app) {
  const { tasks } = await get(`/tasks?world=${app}`);
  console.log(`${app} has ${tasks.length} tasks. First: ${tasks[0]?.title}`);
}

const { runs } = await get("/runs");
for (const r of runs.slice(0, 3)) {
  const { summary } = await get(`/runs/${r.id}`);
  console.log(`${r.id}: ${r.agentName}, ${summary.passed}/${summary.done} passed`);
}
