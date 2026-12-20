import { Clock, Mail, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function HeaderTopBar() {
  return (
    <div className="dark-island hidden border-b border-line-light bg-ink xl:block">
      <div className="flex items-center justify-between px-[30px] py-2.5 text-[15px] text-text">
        <ul className="flex items-center gap-5">
          <li className="flex items-center gap-1.5">
            <MapPin aria-hidden className="size-4 text-theme-ink" />
            {site.address}
          </li>
          <li aria-hidden className="h-3.5 w-px bg-white/20" />
          <li>
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:opacity-80">
              <Mail aria-hidden className="size-4 text-theme-ink" />
              {site.email}
            </a>
          </li>
        </ul>
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5">
            <Clock aria-hidden className="size-4 text-theme-ink" />
            {site.hours}
          </span>
          <ul className="flex items-center gap-3.5">
            {site.socials.map((s) => (
              <li key={s.network}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-[30px] place-items-center rounded-full bg-white/10 text-white transition hover:bg-theme hover:text-on-theme"
                >
                  <SocialIcon network={s.network} className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
