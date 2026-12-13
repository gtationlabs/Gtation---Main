import type { ClientLogo } from "@/lib/content-schema";

/** Clients shown on gtation.com. The SVGs are text placeholders: replace with the real logo files. */
const names = [
  "Travel Jai",
  "Rich Apparel",
  "Point Apparel",
  "Nesh Foundation",
  "Marinara",
  "Lumii",
  "K2",
  "Fabriklo",
  "Colaz Aesthetics",
  "Chambray Sourcing",
  "Chambray Fashion",
  "Canvas",
];

export const clients: ClientLogo[] = names.map((name) => ({
  name,
  logo: `/images/clients/${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.svg`,
}));
