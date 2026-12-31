export async function saveVisit(client, name) {
  await client.query("insert into visits (full_name) values ($1)", [name]);
}
