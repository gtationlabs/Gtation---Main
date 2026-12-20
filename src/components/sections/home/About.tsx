import Image from "next/image";
import { home } from "@/content/home";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { CounterStat } from "@/components/ui/CounterStat";
import { ImageScale } from "@/components/motion/ImageScale";
import { ScrubText } from "@/components/motion/ScrubText";
import { Reveal } from "@/components/motion/Reveal";

export function About() {
  const { about } = home;
  return (
    <section aria-labelledby="about-title" className="section-padding">
      <div className="container-site">
        <div className="flex flex-wrap items-start justify-between gap-[30px] 2xl:flex-nowrap">
          <Eyebrow className="shrink-0">{about.eyebrow}</Eyebrow>
          <ScrubText>
            <h2 id="about-title" className="max-w-[880px]">
              {about.title}
            </h2>
          </ScrubText>
        </div>

        <div className="mt-[30px] grid gap-6 lg:grid-cols-12 2xl:mt-[60px]">
          <ImageScale className="rounded-md lg:col-span-4 2xl:max-w-[416px]">
            <Image
              src={about.image.src}
              alt={about.image.alt}
              width={832}
              height={1000}
              sizes="(min-width: 992px) 33vw, 100vw"
              className="h-full w-full rounded-md object-cover"
            />
          </ImageScale>
          <div className="flex flex-wrap items-start gap-[30px] lg:col-span-8 2xl:ml-[25px] 2xl:flex-nowrap 2xl:gap-[55px]">
            <CounterStat
              value={about.stat.value}
              suffix={about.stat.suffix}
              label={about.stat.label}
              className="min-w-[260px] 2xl:mt-[30px]"
              valueClassName="text-theme-ink text-[80px] 2xl:text-[134px]"
              labelClassName="font-heading text-lg font-semibold text-header max-w-[230px] leading-[1.56]"
            />
            <Reveal className="rounded-sm bg-surface p-[30px] 2xl:mt-[30px]">
              {about.paragraphs.map((p) => (
                <p key={p} className="mb-[15px]">
                  {p}
                </p>
              ))}
              <Button href={about.cta.href} className="mt-1.5">
                {about.cta.label}
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
