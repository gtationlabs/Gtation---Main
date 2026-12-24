// Prints which Supabase project DATABASE_URL / DIRECT_URL point at.
// Never prints passwords — only user, host and port.
const fs = require("fs");
const text = fs.readFileSync(".env.local", "utf8");
for (const key of ["DATABASE_URL", "DIRECT_URL"]) {
  const match = text.match(new RegExp("^" + key + "=(.*)$", "m"));
  if (!match) {
    console.log(key, "missing");
    continue;
  }
  try {
    const url = new URL(match[1].trim().replace(/^"|"$/g, ""));
    console.log(key, "user:", url.username, "host:", url.hostname, "port:", url.port);
  } catch {
    console.log(key, "parse error");
  }
}
