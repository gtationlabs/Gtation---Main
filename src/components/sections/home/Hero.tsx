import Image from "next/image";
import { Plus } from "lucide-react";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RotatingTextBadge } from "@/components/ui/RotatingTextBadge";
import { VideoButton } from "@/components/ui/VideoButton";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";

export function Hero() {
  const { hero } = home;
  return (
    <section
      aria-labelledby="hero-title"
      className="relative z-[1] overflow-hidden rounded-b-2xl bg-dark-glow pt-[130px] pb-20 lg:pt-[180px] lg:pb-[100px] 2xl:pt-[200px]"
    >
      <div className="custom-container grid items-center gap-10 lg:grid-cols-2 lg:gap-6">
        <div className="flex flex-col justify-between self-stretch">
          <div className="mb-8 xl:mb-[115px]">
            <Eyebrow tone="glass" className="bg-white/10">
              {hero.eyebrow}
            </Eyebrow>
            <SplitReveal>
              <h1 id="hero-title" className="my-5 max-w-[640px] text-white">
                {hero.title}
              </h1>
            </SplitReveal>
            <Reveal delay={0.3}>
              <p className="max-w-[464px] text-lg leading-[1.55] text-white">{hero.intro}</p>
            </Reveal>
            <Reveal delay={0.5} className="mt-[30px] flex flex-wrap gap-5">
              <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
              <Button href={hero.secondaryCta.href} variant="glass">
                {hero.secondaryCta.label}
              </Button>
            </Reveal>
          </div>
          <Reveal delay={0.7}>
            <p className="font-heading text-[32px] font-semibold text-white">
              {hero.support.value}{" "}
              <span className="text-base font-normal text-white/60">{hero.support.label}</span>
            </p>
            <p className="mt-1 max-w-[360px] text-white/80">{hero.support.caption}</p>
          </Reveal>
        </div>

        <div className="relative mx-auto w-full max-w-[640px] lg:max-w-none 2xl:ml-[110px] 2xl:max-w-[526px]">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            width={1052}
            height={1204}
            priority
            sizes="(min-width: 1400px) 526px, (min-width: 992px) 50vw, 100vw"
            className="h-auto w-full rounded-2xl"
          />

          <div className="absolute bottom-[60px] -ml-[180px] hidden animate-float-bob-y rounded-sm bg-white/10 p-[30px] text-left backdrop-blur-[16px] xl:block">
            <div className="flex items-center">
              {hero.clientsCard.avatars.map((a, i) => (
                <Image
                  key={a.src}
                  src={a.src}
                  alt=""
                  width={52}
                  height={52}
                  className={`size-[52px] rounded-full border-2 border-white ${i > 0 ? "-ml-[15px]" : ""}`}
                />
              ))}
              <span className="-ml-[15px] grid size-[52px] place-items-center rounded-full border-2 border-white bg-ink text-white">
                <Plus aria-hidden className="size-5" />
              </span>
            </div>
            <p className="mt-5 max-w-[190px] font-heading text-xl leading-normal font-semibold text-white">
              {hero.clientsCard.text}
            </p>
          </div>

          <div className="absolute top-[12%] -right-20 hidden xl:block">
            <RotatingTextBadge text={hero.badgeText}>
              <VideoButton videoUrl={site.heroVideoUrl} />
            </RotatingTextBadge>
          </div>
        </div>
      </div>
    </section>
  );
}
