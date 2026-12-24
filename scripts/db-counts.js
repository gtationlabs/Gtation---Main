// Counts rows in the key tables through BOTH connection strings,
// so a seed-vs-website mismatch shows up immediately.
// Never prints passwords.
const fs = require("fs");
const { Client } = require("pg");

const text = fs.readFileSync(".env.local", "utf8");
function envValue(key) {
  const match = text.match(new RegExp("^" + key + "=(.*)$", "m"));
  return match ? match[1].trim().replace(/^"|"$/g, "") : null;
}

async function countsFor(label, connectionString) {
  if (!connectionString) {
    console.log(label, "missing");
    return;
  }
  const client = new Client({ connectionString });
  await client.connect();
  try {
    const tables = ["BlogPost", "Service", "User", "Lead"];
    const parts = [];
    for (const table of tables) {
      const result = await client.query(`SELECT COUNT(*)::int AS n FROM "${table}"`);
      parts.push(`${table}: ${result.rows[0].n}`);
    }
    console.log(label, "->", parts.join(" | "));
  } finally {
    await client.end();
  }
}

(async () => {
  await countsFor("DATABASE_URL (website)", envValue("DATABASE_URL"));
  await countsFor("DIRECT_URL   (seed)   ", envValue("DIRECT_URL"));
})().catch((error) => {
  console.error("Failed:", error.message);
  process.exit(1);
});
