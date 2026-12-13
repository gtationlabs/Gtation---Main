import localFont from "next/font/local";

/**
 * Plus Jakarta Sans and Inter (SIL Open Font License), self-hosted as variable
 * fonts so builds never depend on reaching Google Fonts.
 */
export const headingFont = localFont({
  src: "../fonts/plus-jakarta-sans-latin-wght.woff2",
  weight: "200 800",
  variable: "--font-heading",
  display: "swap",
});

export const bodyFont = localFont({
  src: "../fonts/inter-latin-wght.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
});
