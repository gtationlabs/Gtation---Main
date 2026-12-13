import "server-only";
import { z } from "zod";
import {
  clientLogoSchema,
  faqSchema,
  integrationSchema,
  pricingPlanSchema,
  projectSchema,
  serviceSchema,
  teamMemberSchema,
  testimonialSchema,
} from "./content-schema";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { team } from "@/content/team";
import { testimonials } from "@/content/testimonials";
import { faqs } from "@/content/faqs";
import { pricing } from "@/content/pricing";
import { clients } from "@/content/clients";
import { integrations } from "@/content/integrations";
import { getAllPosts } from "./posts";

function check<T>(name: string, schema: z.ZodType<T>, data: unknown[]) {
  const result = z.array(schema).safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid content in src/content/${name}: ${z.prettifyError(result.error)}`);
  }
}

function unique(name: string, slugs: string[]) {
  const dupes = slugs.filter((s, i) => slugs.indexOf(s) !== i);
  if (dupes.length) throw new Error(`Duplicate slugs in src/content/${name}: ${dupes.join(", ")}`);
}

let validated = false;

/** Validates every content file. Runs once per server/build process; a bad entry fails the build. */
export function validateContent() {
  if (validated) return;
  check("services.ts", serviceSchema, services);
  check("projects.ts", projectSchema, projects);
  check("team.ts", teamMemberSchema, team);
  check("testimonials.ts", testimonialSchema, testimonials);
  check("faqs.ts", faqSchema, faqs);
  check("pricing.ts", pricingPlanSchema, pricing.plans);
  check("clients.ts", clientLogoSchema, clients);
  check("integrations.ts", integrationSchema, integrations);
  unique(
    "services.ts",
    services.map((s) => s.slug),
  );
  unique(
    "projects.ts",
    projects.map((p) => p.slug),
  );
  unique(
    "team.ts",
    team.map((m) => m.slug),
  );
  unique(
    "posts",
    getAllPosts().map((p) => p.slug),
  ); // also validates post frontmatter
  validated = true;
}
