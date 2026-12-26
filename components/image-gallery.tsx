"use client"

import { useState } from "react"
import { PhotoLightbox } from "@/components/photo-lightbox"
import { SectionHeading } from "@/components/section-heading"
import { CAR_PHOTOS } from "@/lib/car-data"
import { photoSrc } from "@/lib/car-types"

export function ImageGallery() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <section id="gallery" className="section bg-[#0b1330]">
      <div className="wrap">
        <SectionHeading
          eyebrow="Hình ảnh"
          title="Ảnh và video thực tế"
          lead="Chụp và quay trực tiếp chiếc xe đang bán. Bấm vào ảnh để phóng to."
        />
        <div className="aspect-video overflow-hidden rounded-3xl border bg-black">
          <iframe
            className="size-full"
            src="https://www.youtube.com/embed/uVdiQXsY7xU"
            title="Video giới thiệu Hyundai Grand i10 2020"
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {CAR_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelected(index)}
              className="group cursor-zoom-in rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bright"
            >
              <span className="block aspect-[4/3] overflow-hidden rounded-2xl border">
                <img
                  src={photoSrc(photo, "sm")}
                  alt={`${photo.title} – Hyundai Grand i10 2020`}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
                />
              </span>
              <span className="mt-3 block font-bold">{photo.title}</span>
              <span className="mt-1 block text-sm text-muted-foreground">{photo.description}</span>
            </button>
          ))}
        </div>
      </div>
      <PhotoLightbox index={selected} onIndexChange={setSelected} />
    </section>
  )
}
