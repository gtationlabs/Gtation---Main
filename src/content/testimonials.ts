import type { Testimonial } from "@/lib/content-schema";

/** Testimonials from gtation.com. Quotes 2 and 3 are summarised; paste the exact wording before launch. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "GTATION transformed our ideas into a website that feels professional, modern, and easy to use.",
    name: "Ryan Hasan",
    role: "Founder",
    company: "Fabriklo",
    avatar: { src: "/images/avatars/avatar-1.png", alt: "Ryan Hasan" },
    rating: 5,
  },
  {
    quote:
      "Gtation gave us a clear strategy and a much stronger online presence. Working with the team has been easy from day one.",
    name: "Saira Mahbub",
    role: "Managing Director",
    company: "Marinara",
    avatar: { src: "/images/avatars/avatar-2.png", alt: "Saira Mahbub" },
    rating: 5,
  },
  {
    quote:
      "Our content is finally consistent and purposeful. Every post now supports our brand and our goals.",
    name: "Ayesha Rahman",
    role: "Marketing Manager",
    company: "Colaz",
    avatar: { src: "/images/avatars/avatar-3.png", alt: "Ayesha Rahman" },
    rating: 5,
  },
];
