"use client";

import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { A11y, Autoplay } from "swiper/modules";
import "swiper/css";
import type { Testimonial } from "@/lib/content-schema";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SliderArrows } from "@/components/ui/SliderArrows";
import { Stars } from "@/components/ui/Stars";

export function Testimonials({
  items,
  eyebrow,
  title,
}: {
  items: Testimonial[];
  eyebrow: string;
  title: string;
}) {
  const swiperRef = useRef<SwiperType | null>(null);
  return (
    <section aria-labelledby="testimonials-title" className="section-padding">
      <div className="container-site">
        <SectionTitle
          id="testimonials-title"
          eyebrow={eyebrow}
          title={title}
          align="center"
          className="max-w-[640px]"
        />
        <div
          className="relative mt-12"
          onFocusCapture={() => swiperRef.current?.autoplay?.stop()}
          onBlurCapture={() => swiperRef.current?.autoplay?.start()}
        >
          <Swiper
            modules={[Autoplay, A11y]}
            onSwiper={(s) => (swiperRef.current = s)}
            loop={items.length > 2}
            speed={1000}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 5000, pauseOnMouseEnter: true, disableOnInteraction: false }}
            breakpoints={{ 992: { slidesPerView: 2 } }}
          >
            {items.map((t, i) => (
              <SwiperSlide key={`${t.name}-${i}`} className="!h-auto">
                <figure className="flex h-full flex-col rounded-[10px] bg-surface p-[30px] md:p-[60px]">
                  <Stars value={t.rating} />
                  <span className="sr-only">Rated {t.rating} out of 5</span>
                  <blockquote className="mt-6 mb-[30px] font-heading text-lg leading-[1.5] font-medium text-header md:text-[22px]">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-auto flex items-center justify-between gap-4 border-t border-line-light pt-6">
                    <div className="flex items-center gap-4">
                      <Image
                        src={t.avatar.src}
                        alt={t.avatar.alt}
                        width={64}
                        height={64}
                        className="size-16 rounded-sm"
                      />
                      <div>
                        <p className="font-heading text-lg font-semibold text-header">{t.name}</p>
                        <p className="text-sm">{t.role}</p>
                      </div>
                    </div>
                    <p className="font-heading text-xl font-bold text-header/60">{t.company}</p>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
          <SliderArrows
            label="testimonials"
            className="mt-8 justify-center 3xl:pointer-events-none 3xl:absolute 3xl:inset-x-[-28px] 3xl:top-1/2 3xl:z-10 3xl:mt-0 3xl:-translate-y-1/2 3xl:justify-between 3xl:[&>button]:pointer-events-auto"
            onPrev={() => swiperRef.current?.slidePrev()}
            onNext={() => swiperRef.current?.slideNext()}
          />
        </div>
      </div>
    </section>
  );
}
