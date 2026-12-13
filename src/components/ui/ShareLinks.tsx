import { absoluteUrl } from "@/lib/jsonld";
import { SocialIcon } from "./SocialIcon";

export function ShareLinks({ path, title }: { path: string; title: string }) {
  const url = encodeURIComponent(absoluteUrl(path));
  const text = encodeURIComponent(title);
  const links = [
    {
      network: "facebook" as const,
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    },
    {
      network: "x" as const,
      label: "X",
      href: `https://x.com/intent/post?url=${url}&text=${text}`,
    },
    {
      network: "linkedin" as const,
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    },
  ];
  return (
    <ul className="flex gap-2.5">
      {links.map((l) => (
        <li key={l.network}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share on ${l.label}`}
            className="grid size-10 place-items-center rounded-full bg-bg text-header transition hover:bg-theme hover:text-on-theme"
          >
            <SocialIcon network={l.network} className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
