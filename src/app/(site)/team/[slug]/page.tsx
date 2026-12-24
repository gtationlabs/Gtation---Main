import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/ui/JsonLd";
import { personJsonLd } from "@/lib/jsonld";
import { Mail, Phone } from "lucide-react";
import { getSiteTeam } from "@/server/queries/site-content";
import { site } from "@/content/site";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ContactForm } from "@/components/ui/ContactForm";
import { SkillBars } from "@/components/ui/SkillBars";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ImageScale } from "@/components/motion/ImageScale";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  if (!site.features.teamProfiles) return [];
  const team = await getSiteTeam();
  return team.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const team = await getSiteTeam();
  const { slug } = await params;
  const member = team.find((m) => m.slug === slug);
  if (!member || !site.features.teamProfiles) return {};
  return {
    title: `${member.name}, ${member.role}`,
    description: member.bio,
    alternates: { canonical: `/team/${member.slug}` },
  };
}

export default async function TeamMemberPage({ params }: Params) {
  const team = await getSiteTeam();
  const { slug } = await params;
  const member = team.find((m) => m.slug === slug);
  if (!member || !site.features.teamProfiles) notFound();
  const href = `/team/${member.slug}`;

  return (
    <>
      <Breadcrumb
        title={member.name}
        trail={[
          { label: "Our team", href: "/team" },
          { label: member.name, href },
        ]}
      />
      <section className="section-padding">
        <div className="container-site">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
            <ImageScale className="rounded-md lg:col-span-5">
              <Image
                src={member.photo.src}
                alt={member.photo.alt}
                width={640}
                height={760}
                priority
                sizes="(min-width: 992px) 40vw, 100vw"
                className="h-auto w-full rounded-md"
              />
            </ImageScale>
            <div className="lg:col-span-6 lg:col-start-7">
              <h2>{member.name}</h2>
              <p className="mt-2 font-heading text-lg font-semibold text-theme-strong">
                {member.role}
              </p>
              <p className="mt-5">{member.bio}</p>
              <ul className="mt-8 space-y-4 border-y border-line-light py-6">
                <li className="flex items-center gap-4">
                  <span className="grid size-12 place-items-center rounded-full bg-surface text-theme-ink">
                    <Phone aria-hidden className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm">Phone</span>
                    <span className="font-heading font-semibold text-header">{member.phone}</span>
                  </span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="grid size-12 place-items-center rounded-full bg-surface text-theme-ink">
                    <Mail aria-hidden className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm">Email</span>
                    <span className="font-heading font-semibold text-header">{member.email}</span>
                  </span>
                </li>
              </ul>
              <ul className="mt-6 flex gap-3" aria-label={`${member.name} on social media`}>
                {member.socials.map((s) => (
                  <li key={s.network}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.network}
                      className="grid size-10 place-items-center rounded-full bg-surface text-header transition hover:bg-theme hover:text-on-theme"
                    >
                      <SocialIcon network={s.network} className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:gap-6">
            <div className="lg:pr-10">
              <h3 className="text-[28px] normal-case">More about me</h3>
              {member.about.map((p) => (
                <p key={p} className="mt-4">
                  {p}
                </p>
              ))}
              <h3 className="mt-12 mb-6 text-[28px] normal-case">Skills</h3>
              <SkillBars skills={member.skills} />
            </div>
            <div>
              <h3 className="text-[28px] normal-case">Career</h3>
              <ol className="mt-6 border-l-2 border-theme/30">
                {member.career.map((c) => (
                  <li key={c.year} className="relative pb-8 pl-8 last:pb-0">
                    <span
                      aria-hidden
                      className="absolute top-1.5 -left-[9px] size-4 rounded-full border-4 border-bg bg-theme"
                    />
                    <p className="font-heading text-sm font-bold tracking-wide text-theme-strong">
                      {c.year}
                    </p>
                    <h4 className="mt-1">{c.title}</h4>
                    <p className="mt-1">{c.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-20 rounded-md bg-surface p-6 sm:p-10">
            <h3 className="mb-8 text-[28px] normal-case">Contact me</h3>
            <ContactForm type="team" context={member.name} showService={false} idPrefix="team" />
          </div>
        </div>
      </section>
      <JsonLd
        data={personJsonLd({
          name: member.name,
          role: member.role,
          slug: member.slug,
          photo: member.photo.src,
          socials: member.socials,
        })}
      />
    </>
  );
}
