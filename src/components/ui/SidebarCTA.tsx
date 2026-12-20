import { Phone } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "./Button";

export function SidebarCTA({ title = "Let's bring digital ideas to life." }: { title?: string }) {
  return (
    <div className="rounded-md bg-dark-glow p-[30px] text-center sm:p-10">
      <p className="font-heading text-[28px] leading-[1.25] font-semibold text-white">{title}</p>
      <a
        href={site.phoneHref}
        className="mt-6 inline-flex items-center gap-3 font-heading text-lg font-semibold text-white hover:text-theme-ink"
      >
        <span className="grid size-11 place-items-center rounded-full bg-theme text-on-theme">
          <Phone aria-hidden className="size-5" />
        </span>
        {site.phone}
      </a>
      <div className="mt-6">
        <Button href="/contact">Get in touch</Button>
      </div>
    </div>
  );
}
