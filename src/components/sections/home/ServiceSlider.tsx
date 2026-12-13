"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { A11y, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import type { Service } from "@/lib/content-schema";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionTitleArea } from "@/components/ui/SectionTitleArea";
import { SliderArrows } from "@/components/ui/SliderArrows";

export function ServiceSlider({
  services,
  eyebrow,
  title,
  muted,
  text,
}: {
  services: Service[];
  eyebrow: string;
  title: string;
  muted?: string;
  text: string;
}) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="services-title" className="rounded-2xl bg-surface section-padding">
      <div className="container-site">
        <SectionTitleArea
          title={
            <SectionTitle
              id="services-title"
              eyebrow={eyebrow}
              eyebrowTone="bg"
              title={title}
              muted={muted}
            />
          }
          aside={
            <>
              <p className="max-w-[300px]">{text}</p>
              <SliderArrows
                label="services"
                onPrev={() => swiperRef.current?.slidePrev()}
                onNext={() => swiperRef.current?.slideNext()}
              />
            </>
          }
        />
      </div>
      <div className="mt-10 px-4 sm:px-0 lg:mt-[50px]">
        <Swiper
          modules={[Pagination, A11y]}
          onSwiper={(s) => (swiperRef.current = s)}
          loop={services.length > 4}
          speed={1000}
          spaceBetween={30}
          centeredSlides={false}
          slidesPerView={1}
          pagination={{ clickable: true }}
          breakpoints={{
            576: { slidesPerView: 1.6 },
            768: { slidesPerView: 2.2 },
            1200: { slidesPerView: 3.4 },
            1600: { slidesPerView: 4.4 },
          }}
          className="!pb-16 [--swiper-pagination-bottom:0px] [--swiper-pagination-bullet-horizontal-gap:8px] [--swiper-pagination-bullet-inactive-color:var(--header)] [--swiper-pagination-bullet-inactive-opacity:1] [--swiper-pagination-color:var(--theme)]"
        >
          {services.map((service, i) => (
            <SwiperSlide
              key={service.slug}
              className="!h-auto"
              onMouseEnter={() => setActive(i)}
              onFocusCapture={() => setActive(i)}
            >
              <ServiceCard service={service} active={active === i} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
