import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { site, type NavLink } from "@/content/site";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Logo } from "./Logo";

/** Footer laid out like the current gtation.com: about + socials, two link lists, contact info. */
export function Footer() {
  const year = new Date().getFullYear();
  const quickLinks = site.footer.quickLinks.filter(
    (l) => site.features.pricing || l.href !== "/pricing",
  );
  return (
    <footer className="section-inset mb-[30px] bg-dark-glow text-white/80">
      <div className="container-site pt-[80px] lg:pt-[100px]">
        <div className="grid gap-10 pb-[60px] sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:pb-[80px]">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-[400px] text-white/85">{site.footer.blurb}</p>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {site.socials.map((s) => (
                <li key={s.network}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-10 place-items-center rounded-full bg-ink text-white transition hover:bg-theme hover:text-on-theme"
                  >
                    <SocialIcon network={s.network} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <FooterLinks
            id="footer-quick"
            title="Quick Links"
            links={quickLinks}
            className="lg:col-span-2 lg:col-start-6"
          />
          <FooterLinks
            id="footer-support"
            title="Help & Support"
            links={site.footer.support}
            className="lg:col-span-2 lg:col-start-8"
          />

          <div className="lg:col-span-3 lg:col-start-10">
            <h2 className="text-xl font-semibold text-theme-ink">Contact Info</h2>
            <ul className="mt-6 space-y-4 font-heading font-medium text-white">
              <li className="flex items-start gap-3">
                <MapPin aria-hidden className="mt-1 size-5 shrink-0" />
                <span>{site.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail aria-hidden className="size-5 shrink-0" />
                <a href={`mailto:${site.email}`} className="break-all hover:text-theme-ink">
                  {site.email}
                </a>
              </li>
              {[
                [site.phone, site.phoneHref],
                [site.phone2, site.phone2Href],
              ].map(([label, href]) => (
                <li key={href} className="flex items-center gap-3">
                  <Phone aria-hidden className="size-5 shrink-0" />
                  <a href={href} className="hover:text-theme-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-line-dark py-8 text-center md:flex-row md:text-left">
          <p>
            © {year} <span className="text-theme-ink">{site.name}</span>. All rights reserved.
          </p>
          <ul className="flex items-center gap-4">
            {site.footer.legal.map((l, i) => (
              <li key={l.href} className="flex items-center gap-4">
                {i > 0 && <span aria-hidden className="h-3.5 w-px bg-white/30" />}
                <Link href={l.href} className="hover:text-theme-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({
  id,
  title,
  links,
  className,
}: {
  id: string;
  title: string;
  links: NavLink[];
  className?: string;
}) {
  return (
    <nav aria-labelledby={id} className={className}>
      <h2 id={id} className="text-xl font-semibold text-theme-ink">
        {title}
      </h2>
      <ul className="mt-6 space-y-3.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="group inline-flex items-center gap-3 font-heading font-medium text-white transition-colors hover:text-theme-ink"
            >
              <ArrowUpRight
                aria-hidden
                className="size-4 shrink-0 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-theme-ink"
              />
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
