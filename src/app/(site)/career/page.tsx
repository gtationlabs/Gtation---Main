import type { Metadata } from "next";
import { BadgeCheck, BriefcaseBusiness, Mail, MapPin } from "lucide-react";
import { career } from "@/content/career";
import { getSiteOpenings } from "@/server/queries/site-content";
import { site } from "@/content/site";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: "Career",
  description:
    "Join Gtation, a digital marketing agency in Dhaka. See open roles or send us your CV.",
  alternates: { canonical: "/career" },
};

export default async function CareerPage() {
  const { intro, perks, noOpenings } = career;
  const openings = await getSiteOpenings();
  const cvHref = `mailto:${site.email}?subject=${encodeURIComponent("Job application")}`;
  return (
    <>
      <Breadcrumb title="Career" trail={[{ label: "Career", href: "/career" }]} />

      <section aria-labelledby="career-title" className="section-padding">
        <div className="container-site">
          <SectionTitle
            id="career-title"
            eyebrow={intro.eyebrow}
            title={intro.title}
            muted={intro.highlight}
            align="center"
            className="mx-auto max-w-[720px]"
          >
            <p className="mx-auto mt-5 max-w-[620px]">{intro.body}</p>
          </SectionTitle>

          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {perks.map((p) => (
              <li key={p.title} className="rounded-md bg-surface p-8">
                <span className="grid size-12 place-items-center rounded-full bg-theme text-on-theme">
                  <BadgeCheck aria-hidden className="size-5" />
                </span>
                <h3 className="mt-6 text-xl">{p.title}</h3>
                <p className="mt-2">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="openings-title" className="container-site pb-[120px]">
        <h2 id="openings-title" className="text-center">
          Open positions
        </h2>
        {openings.length > 0 ? (
          <ul className="mt-10 space-y-4">
            {openings.map((o) => (
              <li
                key={o.title}
                className="flex flex-col gap-5 rounded-md bg-surface p-6 sm:p-8 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <h3 className="text-xl">{o.title}</h3>
                  <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                    <span className="inline-flex items-center gap-1.5">
                      <BriefcaseBusiness aria-hidden className="size-4 text-theme-ink" />
                      {o.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin aria-hidden className="size-4 text-theme-ink" />
                      {o.location}
                    </span>
                  </p>
                  <p className="mt-3 max-w-[640px]">{o.summary}</p>
                </div>
                <Button
                  href={`mailto:${site.email}?subject=${encodeURIComponent(`Application: ${o.title}`)}`}
                >
                  Apply now
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mx-auto mt-10 max-w-[760px] rounded-md bg-dark-glow p-8 text-center sm:p-12">
            <Mail aria-hidden className="mx-auto size-8 text-theme-ink" />
            <p className="mt-4 text-white/85">{noOpenings}</p>
            <Button href={cvHref} className="mt-7">
              Send your CV
            </Button>
          </div>
        )}
      </section>
    </>
  );
}
