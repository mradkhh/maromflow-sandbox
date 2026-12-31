import assert from "node:assert/strict";
import { test } from "node:test";
import pg from "pg";

// Needs the test database: DATABASE_URL is set where the tests run for real.
test("saves a visit", { skip: !process.env.DATABASE_URL }, async () => {
  const { saveVisit } = await import("../visits.mjs");
  const client = new pg.Client(process.env.DATABASE_URL);
  await client.connect();
  try {
    const count = async () => (await client.query("select count(*)::int as n from visits")).rows[0].n;
    const before = await count();
    await saveVisit(client, "Ada");
    assert.equal(await count(), before + 1);
  } finally {
    await client.end();
  }
});
