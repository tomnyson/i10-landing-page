"use client"

import { useRef } from "react"
import type { KeyboardEvent } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { CAR_PHOTOS } from "@/lib/car-data"
import { photoSrc } from "@/lib/car-types"

interface PhotoLightboxProps {
  index: number | null
  onIndexChange: (index: number | null) => void
}

export function PhotoLightbox({ index, onIndexChange }: PhotoLightboxProps) {
  const openerRef = useRef<HTMLElement | null>(null)
  const photo = index === null ? undefined : CAR_PHOTOS[index]

  const step = (delta: number) => {
    if (index === null) return
    onIndexChange((index + delta + CAR_PHOTOS.length) % CAR_PHOTOS.length)
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1)
    if (event.key === "ArrowLeft") step(-1)
  }

  // There is no DialogTrigger here, so focus has to be handed back to the opening thumbnail.
  const rememberOpener = () => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
  }

  const restoreFocus = (event: Event) => {
    event.preventDefault()
    openerRef.current?.focus({ preventScroll: true })
  }

  return (
    <Dialog open={photo !== undefined} onOpenChange={open => !open && onIndexChange(null)}>
      {photo && (
        <DialogContent
          showCloseButton={false}
          onKeyDown={handleKeyDown}
          onOpenAutoFocus={rememberOpener}
          onCloseAutoFocus={restoreFocus}
          className="w-auto gap-0 overflow-hidden rounded-3xl border-white/15 bg-card p-0 sm:max-w-[min(92vw,1000px)]"
        >
          <img
            src={photoSrc(photo, "lg")}
            alt={`${photo.title} – Hyundai Grand i10 2020`}
            width={photo.width}
            height={photo.height}
            className="max-h-[72vh] w-auto max-w-full object-contain"
          />
          <DialogClose className="icon-btn absolute right-3 top-3 bg-background/75" aria-label="Đóng">
            <X className="size-5" />
          </DialogClose>
          <div className="flex items-center justify-between gap-4 p-4 sm:p-5">
            <div>
              <DialogTitle className="text-base">{photo.title}</DialogTitle>
              <DialogDescription className="mt-1">{photo.description}</DialogDescription>
            </div>
            <div className="flex shrink-0 gap-2">
              <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Ảnh trước">
                <ChevronLeft className="size-5" />
              </button>
              <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Ảnh tiếp">
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </DialogContent>
      )}
    </Dialog>
  )
}
