import Image from "next/image";
import Link from "next/link";
import type { TeamMember } from "@/lib/content-schema";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { SocialIcon } from "./SocialIcon";

const underline =
  "bg-[linear-gradient(var(--theme),var(--theme))] bg-[length:0%_2px] bg-[position:0_95%] bg-no-repeat transition-[background-size,color] duration-500 hover:bg-[length:100%_2px] hover:text-theme-strong";

export function TeamCard({
  member,
  tone = "light",
}: {
  member: TeamMember;
  tone?: "light" | "dark";
}) {
  const href = site.features.teamProfiles ? `/team/${member.slug}` : undefined;
  return (
    <article className="group relative">
      <div className="relative overflow-hidden rounded-sm">
        <Image
          src={member.photo.src}
          alt={member.photo.alt}
          width={640}
          height={760}
          sizes="(min-width: 1200px) 25vw, (min-width: 768px) 33vw, 100vw"
          className="h-auto w-full scale-[1.02] rounded-sm transition-transform duration-[1500ms] ease-out group-hover:scale-110"
        />
        <span
          aria-hidden
          className="absolute inset-5 z-[9] origin-top-right scale-y-0 rounded-sm bg-white/[0.08] backdrop-blur-[16px] transition-transform duration-400 group-focus-within:scale-y-100 group-hover:scale-y-100"
        />
        <ul
          aria-label={`${member.name} on social media`}
          className="absolute top-[-100px] left-1/2 z-[99] flex -translate-x-1/2 -translate-y-1/2 gap-2.5 opacity-0 transition-all duration-500 group-focus-within:top-1/2 group-focus-within:opacity-100 group-hover:top-1/2 group-hover:opacity-100"
        >
          {member.socials.map((s) => (
            <li key={s.network}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on ${s.network}`}
                className="grid size-9 place-items-center rounded-full bg-surface text-header transition hover:bg-theme hover:text-on-theme"
              >
                <SocialIcon network={s.network} className="size-3.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-5">
        <h3 className={cn("text-xl sm:text-2xl", tone === "dark" ? "text-white" : "text-header")}>
          {href ? (
            <Link href={href} className={underline}>
              {member.name}
            </Link>
          ) : (
            member.name
          )}
        </h3>
        <p className={cn("mt-1", tone === "dark" ? "text-white/70" : "text-text")}>{member.role}</p>
      </div>
    </article>
  );
}
