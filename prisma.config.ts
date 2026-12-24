import "dotenv/config";
import { config as loadEnv } from "dotenv";
import { defineConfig } from "prisma/config";

// Prisma 7 keeps connection URLs here, not in schema.prisma.
// Migrations run against DIRECT_URL (Supabase session pooler,
// port 5432); the app runtime uses DATABASE_URL through the
// driver adapter in src/lib/db.ts.
loadEnv({ path: ".env.local" });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
  },
});
