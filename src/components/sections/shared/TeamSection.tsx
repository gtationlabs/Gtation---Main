import type { TeamMember } from "@/lib/content-schema";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TeamCard } from "@/components/ui/TeamCard";
import { Reveal } from "@/components/motion/Reveal";

export function TeamSection({
  members,
  eyebrow,
  title,
  text,
  cta,
}: {
  members: TeamMember[];
  eyebrow: string;
  title: string;
  text: string;
  cta: { label: string; href: string };
}) {
  return (
    <section aria-labelledby="team-title" className="section-inset !rounded-[20px] bg-dark-glow">
      <div className="container-site section-padding">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          <div>
            <SectionTitle id="team-title" eyebrow={eyebrow} title={title} tone="dark" />
            <p className="mt-5 mb-[30px] max-w-[299px] text-white">{text}</p>
            <Button href={cta.href}>{cta.label}</Button>
          </div>
          {members.slice(0, 3).map((m, i) => (
            <Reveal key={m.slug} from="left" delay={0.3 + i * 0.2}>
              <TeamCard member={m} tone="dark" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
