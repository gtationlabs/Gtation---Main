import type { TeamMember } from "@/lib/content-schema";

/** Team from gtation.com. Photos, bios and contact details are [Placeholder] until provided. */
const people: [string, string, string][] = [
  ["masuma-aktar", "Masuma Aktar", "Founder & Managing Director"],
  ["md-habibul-hasan", "Md Habibul Hasan", "CEO & Co-Founder"],
  ["anindya-sarker", "Anindya Sarker", "Marketing Manager"],
  ["kohinoor-akter", "Kohinoor Akter", "Sr. Executive, HR & Admin"],
  ["md-joynal-abedin", "Md. Joynal Abedin", "Sr. Executive, Accounts"],
];

export const team: TeamMember[] = people.map(([slug, name, role], i) => ({
  slug,
  name,
  role,
  photo: {
    src: `/images/team/member-${i + 1}.jpg`,
    alt: `Portrait of ${name}, ${role} at Gtation`,
  },
  bio: `${name} is ${role} at Gtation. [Placeholder] Add a short introduction in their own words.`,
  about: [
    "[Placeholder] A longer paragraph about this person's background, experience and the work they lead at Gtation.",
  ],
  email: "gtation.info@gmail.com",
  phone: "+880 1901401749",
  socials: [
    { network: "linkedin", href: "https://www.linkedin.com/company/gtation/" },
    { network: "facebook", href: "https://www.facebook.com/gtation" },
  ],
  skills: [
    { label: "Strategy", value: 90 },
    { label: "Leadership", value: 85 },
    { label: "Communication", value: 95 },
  ],
  career: [
    { year: "[Year]", title: "Joined Gtation", text: "[Placeholder] Career milestone." },
    { year: "[Year]", title: "[Milestone]", text: "[Placeholder] Career milestone." },
  ],
}));

export const getTeamMember = (slug: string) => team.find((m) => m.slug === slug);
