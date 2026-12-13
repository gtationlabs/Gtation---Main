import type { Faq } from "@/lib/content-schema";

/** FAQs based on gtation.com (home, services and packages pages). */
export const faqs: Faq[] = [
  {
    category: "General",
    question: "What services does Gtation provide?",
    answer:
      "We offer website development, digital marketing, SEO, social media marketing, Facebook, Instagram, Google and YouTube ads, graphics design, product photography and videography, and business planning and branding.",
  },
  {
    category: "General",
    question: "How do I get started with Gtation?",
    answer:
      "Contact us by phone, WhatsApp or the contact form to book a free consultation. We'll learn about your goals and recommend the right plan.",
  },
  {
    category: "General",
    question: "Do you provide ongoing support?",
    answer:
      "Yes. We provide ongoing support and maintenance, and our team is available 24/7 when you need help.",
  },
  {
    category: "Websites",
    question: "How long does it take to build a website?",
    answer:
      "A standard website usually takes 2–4 weeks. Custom websites and web applications typically take 6–12 weeks depending on features.",
  },
  {
    category: "Websites",
    question: "Will my website be mobile-friendly and SEO-friendly?",
    answer:
      "Yes. Every site we build is fully responsive on mobile, tablet and desktop and follows SEO best practices from the start.",
  },
  {
    category: "Websites",
    question: "Do you develop both WordPress and custom websites?",
    answer:
      "Yes. We build WordPress sites and custom web applications with React.js, Next.js, Supabase and MongoDB.",
  },
  {
    category: "Pricing",
    question: "How much does a website or digital marketing service cost?",
    answer:
      "It depends on your goals and scope, so we give a custom quote after a free consultation. Our packages show typical starting points.",
  },
  {
    category: "Pricing",
    question: "What is included in your social media marketing packages?",
    answer:
      "Packages include static post designs, reels, motion ads, caption writing, ad campaign setup and monitoring, analytics setup and monthly reporting. The exact amounts depend on the package.",
  },
  {
    category: "Pricing",
    question: "How do I choose the right package for my business?",
    answer:
      "Start with your goals and budget. If you're unsure, book a free consultation and we'll recommend the package that fits, or build a custom one.",
  },
];

export const faqCategories = Array.from(new Set(faqs.map((f) => f.category ?? "General")));
export const faqsByCategory = (category: string) =>
  faqs.filter((f) => (f.category ?? "General") === category);
