export async function saveVisit(client, name) {
  await client.query("insert into visits (full_name, visited_on) values ($1, current_date)", [name]);
}
