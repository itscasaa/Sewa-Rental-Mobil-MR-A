import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import { useState } from "react";
import "swiper/css";
import "swiper/css/navigation";

/**
 * Main image + thumbnail gallery for the Car Detail page.
 * @param {string[]} images
 * @param {string} alt
 */
export default function CarGallery({ images = [], alt = "" }) {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  if (!images.length) return null;

  return (
    <div className="fade-up">
      <Swiper
        modules={[Navigation, Thumbs]}
        navigation
        thumbs={{ swiper: thumbsSwiper }}
        className="mb-4 overflow-hidden rounded-2xl"
      >
        {images.map((src, i) => (
          <SwiperSlide key={src}>
            <img
              src={src}
              alt={`${alt} — view ${i + 1}`}
              className="h-[420px] w-full object-cover sm:h-[520px]"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {images.length > 1 && (
        <Swiper
          onSwiper={setThumbsSwiper}
          modules={[Thumbs]}
          slidesPerView={4}
          spaceBetween={12}
          watchSlidesProgress
          className="thumbnail-swiper"
        >
          {images.map((src, i) => (
            <SwiperSlide key={`thumb-${src}`}>
              <img
                src={src}
                alt={`${alt} — thumbnail ${i + 1}`}
                className="h-20 w-full cursor-pointer rounded-lg object-cover opacity-60 transition-opacity hover:opacity-100"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  );
}
