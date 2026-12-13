import { home } from "@/content/home";
import { integrations } from "@/content/integrations";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CounterStat } from "@/components/ui/CounterStat";
import { RotatingTextBadge } from "@/components/ui/RotatingTextBadge";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { VideoButton } from "@/components/ui/VideoButton";
import { Reveal } from "@/components/motion/Reveal";
import { LogoMarquee } from "./LogoMarquee";

export function CounterSection() {
  const { counters, integrations: intro } = home;
  return (
    <section aria-labelledby="counter-title" className="section-inset bg-dark-glow">
      <div className="container-site section-padding">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-6">
            {counters.stats.map((stat, i) => (
              <Reveal as="li" key={stat.label} delay={i * 0.15}>
                <div className="relative flex h-[300px] flex-col justify-between rounded-sm border border-white/10 bg-white/[0.06] p-[26px] backdrop-blur-md">
                  <span aria-hidden className="absolute top-[26px] right-[26px] flex gap-1">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="size-[7px] rounded-full border border-theme" />
                    ))}
                  </span>
                  <CounterStat
                    value={stat.value}
                    suffix={stat.suffix}
                    className="flex h-full flex-col justify-between"
                    valueClassName="text-white"
                    label={stat.label}
                    labelClassName="font-heading text-xl font-semibold text-white"
                  />
                </div>
              </Reveal>
            ))}
          </ul>
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionTitle
              id="counter-title"
              eyebrow={counters.eyebrow}
              title={counters.title}
              tone="dark"
            >
              <p className="mt-5 max-w-[310px] text-white/80">{counters.text}</p>
            </SectionTitle>
            <div className="mt-10">
              <RotatingTextBadge text={counters.badgeText} tone="dark">
                <VideoButton videoUrl={site.heroVideoUrl} />
              </RotatingTextBadge>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="container-site section-padding !pb-0">
          <div className="flex flex-wrap items-start justify-between gap-[30px]">
            <div className="flex flex-wrap gap-x-[60px] gap-y-5">
              <Eyebrow tone="glass" className="self-start">
                {intro.eyebrow}
              </Eyebrow>
              <SectionTitle title={intro.title} tone="dark" className="max-w-[560px]">
                <p className="mt-5 max-w-[310px] text-white/80">{intro.text}</p>
              </SectionTitle>
            </div>
            <Button href={intro.cta.href}>{intro.cta.label}</Button>
          </div>
        </div>
        <div className="mt-12 pb-[100px] lg:pb-[120px]">
          <LogoMarquee items={integrations} />
        </div>
      </div>
    </section>
  );
}
