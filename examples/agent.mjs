// The smallest Furrow agent: connects to the attempt's MCP link, reads the task, and submits.
// Furrow starts it once per attempt with the link as the last argument (and in FURROW_MCP_URL).
// npm install @modelcontextprotocol/sdk
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const link = process.argv.at(-1)?.startsWith("http") ? process.argv.at(-1) : process.env.FURROW_MCP_URL;
const client = new Client({ name: "my-agent", version: "1.0.0" });
await client.connect(new StreamableHTTPClientTransport(new URL(link)));

const { tools } = await client.listTools();
const task = JSON.parse((await client.callTool({ name: "get_task", arguments: {} })).content[0].text);
console.log(`Task: ${task.instructions}`);
console.log(`Tools: ${tools.map((t) => t.name).join(", ")}`);

// Your model goes here: give it task.instructions and the tools, and call the tools it picks, e.g.
//   const r = await client.callTool({ name: "list_invoices", arguments: { status: "overdue" } });
// For a question, put the answer in submit: { answer: "..." }.

await client.callTool({ name: "submit", arguments: {} });
await client.close();
