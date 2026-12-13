type Redirect = { source: string; destination: string; permanent: boolean };
import { services } from "./src/content/services";

/**
 * Old gtation.com (WordPress) URLs → new routes. Permanent (308) so search engines move
 * rankings across. Add any other old URL you find in Search Console here.
 */
const pages: [from: string, to: string][] = [
  ["/about-us", "/about"],
  ["/contact-us", "/contact"],
  ["/packages", "/pricing"],
  ["/blogs", "/blog"],
  ["/projects", "/portfolio"],
  ["/privacy-policy", "/privacy"],
  ["/terms-conditions", "/terms"],
  // Old misspelled slug used on the live site.
  ["/digital-markting", "/services/digital-marketing-service"],
];

export const redirects: Redirect[] = [
  ...pages,
  // Service pages lived at the site root, e.g. /website-development/.
  ...services.map((s): [string, string] => [`/${s.slug}`, `/services/${s.slug}`]),
].map(([source, destination]) => ({ source, destination, permanent: true }));
