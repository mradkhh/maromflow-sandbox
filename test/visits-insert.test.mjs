import assert from "node:assert/strict";
import { test } from "node:test";
import { saveVisit } from "../visits.mjs";

// Runs without a database: checks what saveVisit sends to the client.
test("sends the name as a query parameter", async () => {
  const calls = [];
  const client = { query: async (...args) => void calls.push(args) };
  await saveVisit(client, "Ada");
  assert.deepEqual(calls, [["insert into visits (full_name, visited_on) values ($1, current_date)", ["Ada"]]]);
});
