import type { Service } from "@/lib/content-schema";

/**
 * Gtation's services (from gtation.com). Slugs match the live site so old links can redirect.
 * Body copy marked [Placeholder] still needs Gtation's own wording.
 * `icon` must be one of the keys in src/components/ui/ServiceIcon.tsx.
 */
const steps = [
  {
    number: "01",
    title: "Discovery and strategy",
    text: "We learn your goals, audience and competitors, then agree a clear plan and budget.",
  },
  {
    number: "02",
    title: "Create and launch",
    text: "Our designers, developers and marketers build, test and launch the work in visible stages.",
  },
  {
    number: "03",
    title: "Measure and grow",
    text: "We track results, report every month and keep improving what works.",
  },
];

const faqs = [
  {
    question: "How do I get started?",
    answer:
      "Book a free consultation by phone, WhatsApp or the contact form. We'll discuss your goals and send a clear proposal.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes. We offer ongoing support and maintenance after launch, with 24/7 help when you need it.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Every business is different, so we give a custom quote after understanding your needs. See our packages for typical starting points.",
  },
];

type Seed = {
  slug: string;
  title: string;
  icon: Service["icon"];
  excerpt: string;
  intro: string;
  checklist: string[];
};

const seeds: Seed[] = [
  {
    slug: "website-development",
    title: "Website Development",
    icon: "globe",
    excerpt:
      "Responsive, user-friendly websites that strengthen your online presence and convert visitors.",
    intro:
      "From WordPress business sites and e-commerce stores to custom React.js and Next.js applications, we build fast, SEO-friendly websites that look great on every device.",
    checklist: [
      "Custom UI/UX design",
      "Mobile, tablet and desktop responsive",
      "WordPress or custom Next.js build",
      "SEO-friendly structure",
      "E-commerce and payment gateways",
      "Security and backup setup",
      "Domain and hosting assistance",
    ],
  },
  {
    slug: "digital-marketing-service",
    title: "Digital Marketing",
    icon: "megaphone",
    excerpt:
      "SEO, social media, paid ads, content strategy, branding and lead generation in one plan.",
    intro:
      "We plan and run full-funnel digital marketing that builds visibility, brings in qualified leads and turns them into loyal customers.",
    checklist: [
      "Marketing strategy and planning",
      "Social media management",
      "Paid advertising campaigns",
      "Content strategy and creation",
      "Lead generation",
      "Analytics and monthly reporting",
    ],
  },
  {
    slug: "graphics-design",
    title: "Graphics Design",
    icon: "palette",
    excerpt: "Eye-catching designs that build a strong, consistent brand identity.",
    intro:
      "Logos, social media posts, ad creatives, print and packaging: our designers create visuals that make your brand recognisable everywhere.",
    checklist: [
      "Logo and brand identity",
      "Social media post design",
      "Ad creatives (static and motion)",
      "Business cards and print",
      "Covers and banners",
      "Files in JPG, PNG and MP4",
    ],
  },
  {
    slug: "search-engine-optimization-seo",
    title: "Search Engine Optimization (SEO)",
    icon: "search",
    excerpt: "Higher Google rankings and more organic traffic from the people searching for you.",
    intro:
      "We audit, optimise and grow your site's search visibility with keyword research, on-page and technical SEO, quality backlinks and content.",
    checklist: [
      "Website SEO audit",
      "Keyword and competitor research",
      "On-page optimisation",
      "Technical SEO fixes",
      "Off-page SEO and backlinks",
      "Google Search Console and Analytics",
      "Monthly performance report",
    ],
  },
  {
    slug: "social-media-marketing-smm",
    title: "Social Media Marketing (SMM)",
    icon: "share",
    excerpt: "Grow and engage your audience on Facebook, Instagram, LinkedIn and more.",
    intro:
      "We set up, design and manage your social channels with consistent content, reels and campaigns that build a community around your brand.",
    checklist: [
      "Page setup and audit",
      "Static posts and reels",
      "Copy and caption writing",
      "Competitor analysis",
      "Community management",
      "Monthly reporting",
    ],
  },
  {
    slug: "facebook-instagram-ads",
    title: "Facebook & Instagram Ads",
    icon: "target",
    excerpt: "Targeted Meta ad campaigns that reach the right people and drive sales.",
    intro:
      "From pixel setup to creative and optimisation, we run Facebook and Instagram campaigns focused on leads, sales and return on ad spend.",
    checklist: [
      "Ads account and Pixel setup",
      "Audience research and targeting",
      "Ad creative and copy",
      "Advanced campaign setup",
      "Daily monitoring and optimisation",
      "Campaign reporting",
    ],
  },
  {
    slug: "google-youtube-ads",
    title: "Google & YouTube Ads",
    icon: "play",
    excerpt: "Search, display and video campaigns that bring traffic and leads at scale.",
    intro:
      "We plan and manage Google Search, Display and YouTube campaigns with conversion tracking so every taka of budget is measured.",
    checklist: [
      "Campaign strategy",
      "Keyword and audience targeting",
      "Search, display and video ads",
      "Conversion tracking",
      "Ongoing optimisation",
      "Performance reporting",
    ],
  },
  {
    slug: "business-planning-branding",
    title: "Business Planning & Branding",
    icon: "briefcase",
    excerpt: "Clear business planning and branding that give your company a strong identity.",
    intro:
      "We help you define your positioning, audience and message, then turn it into a brand and plan you can grow with.",
    checklist: [
      "Market and competitor research",
      "Brand positioning",
      "Visual identity",
      "Brand guidelines",
      "Go-to-market planning",
    ],
  },
  {
    slug: "product-photography-videography",
    title: "Product Photography & Videography",
    icon: "camera",
    excerpt: "Professional product visuals and videos that make people stop scrolling.",
    intro:
      "Studio and lifestyle product photography, short-form video and edits made for your website, marketplaces and social media.",
    checklist: [
      "Product and catalogue shoots",
      "Lifestyle photography",
      "Reels and short videos",
      "Video editing",
      "Script writing",
      "Web-ready exports",
    ],
  },
];

export const services: Service[] = seeds.map((s, i) => {
  const img = (i % 6) + 1;
  return {
    slug: s.slug,
    title: s.title,
    icon: s.icon,
    excerpt: s.excerpt,
    heroImage: { src: `/images/services/service-${img}.jpg`, alt: `${s.title} by Gtation` },
    intro: [
      s.intro,
      "[Placeholder] Add a second paragraph in Gtation's own words: who this service is for, typical results and what makes your approach different.",
    ],
    checklist: s.checklist,
    sections: [
      {
        title: "How we work",
        body: "Every project starts with understanding your business. We then plan, create and launch in clear stages, and report on results so you always know what your budget is achieving.",
      },
    ],
    steps,
    gallery: [
      { src: `/images/gallery/gallery-${img}.jpg`, alt: `${s.title} example work` },
      { src: `/images/gallery/gallery-${(img % 6) + 1}.jpg`, alt: `${s.title} team at work` },
    ],
    faqs,
  };
});

export const getService = (slug: string) => services.find((s) => s.slug === slug);
