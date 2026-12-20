"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay } from "swiper/modules";
import "swiper/css";
import type { ClientLogo } from "@/lib/content-schema";
import { cn } from "@/lib/cn";

/** Client logo strip, autoplaying loop. Pauses on hover. */
export function BrandSlider({ logos, className }: { logos: ClientLogo[]; className?: string }) {
  // Loop mode needs at least twice the visible slides.
  const slides = logos.length < 12 ? [...logos, ...logos] : logos;
  return (
    <section aria-label="Our clients" className={cn("brand-container py-[30px]", className)}>
      <Swiper
        modules={[Autoplay, A11y]}
        loop
        speed={1300}
        spaceBetween={30}
        autoplay={{ delay: 2000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        slidesPerView={2}
        breakpoints={{
          768: { slidesPerView: 3.3 },
          992: { slidesPerView: 4.5 },
          1200: { slidesPerView: 5.5 },
          1400: { slidesPerView: 6 },
        }}
        a11y={{ enabled: true }}
      >
        {slides.map((logo, i) => (
          <SwiperSlide key={`${logo.name}-${i}`} aria-hidden={i >= logos.length || undefined}>
            <div className="group grid h-[124px] place-items-center rounded-sm bg-surface px-6">
              <Image
                src={logo.logo}
                alt={logo.name}
                width={200}
                height={40}
                unoptimized
                className="h-10 w-auto opacity-60 brightness-0 invert transition light:invert-0 light:opacity-50 duration-300 group-hover:opacity-100"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
