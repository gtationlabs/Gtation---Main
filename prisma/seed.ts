// Seed script — run with: npx prisma db seed
//
// Phase 1 tasks (not implemented yet):
// 1. Create the first ADMIN user from ADMIN_EMAIL / ADMIN_PASSWORD env vars.
// 2. Import existing hardcoded content from src/content/*.ts into the
//    database (services, portfolio, packages, team, clients,
//    testimonials, faqs, career, blog posts).
//
// Never hardcode real credentials here — read them from the environment.

async function main() {
  console.log("Seed not implemented yet — see docs/backend-plan.md Phase 1.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
