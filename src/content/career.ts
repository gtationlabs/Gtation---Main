/**
 * Career page copy. Add a role to `openings` to list it; with none, the page shows the
 * "send us your CV" message. Values in [brackets] are placeholders.
 */
export type Opening = {
  title: string;
  type: string;
  location: string;
  summary: string;
};

export const career = {
  intro: {
    eyebrow: "Join our team",
    title: "Grow your career with",
    highlight: "Gtation.",
    body: "We are a team of strategists, designers, developers and marketers in Dhaka helping brands grow online. If you love creative work that shows real results, we would like to hear from you.",
  },
  perks: [
    {
      title: "Learn every day",
      body: "Work across websites, ads, SEO, social and branding for clients in many industries.",
    },
    {
      title: "Real ownership",
      body: "Lead your own projects, share ideas openly and see the impact of your work.",
    },
    {
      title: "Supportive team",
      body: "Friendly people, clear goals and regular feedback to help you grow.",
    },
  ],
  openings: [] as Opening[],
  noOpenings:
    "[Placeholder] There are no open positions right now, but we are always happy to meet talented people. Send your CV and portfolio and we will contact you when a matching role opens.",
};
