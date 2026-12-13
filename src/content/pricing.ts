import type { PricingPlan } from "@/lib/content-schema";

/** Monthly digital marketing packages from gtation.com (prices in BDT).
 *  Set `site.features.pricing` to false to hide the page. Add `yearly` prices to show the toggle. */
export const pricing: {
  currency: string;
  locale: string;
  yearlySavingLabel: string;
  note: string;
  plans: PricingPlan[];
} = {
  currency: "BDT",
  locale: "en-BD",
  yearlySavingLabel: "Save 20%",
  note: "Website, SEO and content packages are quoted individually. Contact us for a custom plan.",
  plans: [
    {
      slug: "elite",
      name: "Elite Package",
      description: "A strong monthly social media presence for growing brands.",
      monthly: 15000,
      highlighted: false,
      features: [
        { label: "8 static post designs", included: true },
        { label: "4 reels", included: true },
        { label: "1 motion ad video", included: true },
        { label: "2 advanced ad campaigns", included: true },
        { label: "Google Analytics setup", included: true },
        { label: "Facebook live setup", included: false },
        { label: "Blog posts", included: false },
      ],
    },
    {
      slug: "privilege",
      name: "Privilege Package",
      description: "More content and campaigns for brands ready to scale.",
      monthly: 20000,
      highlighted: true,
      features: [
        { label: "12 static post designs", included: true },
        { label: "8 reels", included: true },
        { label: "2 motion ad videos", included: true },
        { label: "3 advanced ad campaigns", included: true },
        { label: "Google Analytics setup", included: true },
        { label: "Facebook live setup", included: false },
        { label: "Blog posts", included: false },
      ],
    },
    {
      slug: "platinum",
      name: "Platinum Package",
      description: "Full-scale content, ads and reporting for market leaders.",
      monthly: 30000,
      highlighted: false,
      features: [
        { label: "16 static post designs", included: true },
        { label: "12 reels", included: true },
        { label: "3 motion ad videos", included: true },
        { label: "5 advanced ad campaigns", included: true },
        { label: "Google Analytics setup", included: true },
        { label: "1 Facebook live setup", included: true },
        { label: "2 blog posts", included: true },
      ],
    },
  ],
};
