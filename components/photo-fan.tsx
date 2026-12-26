"use client"

import { useRef, useState } from "react"
import type { CSSProperties, PointerEvent } from "react"
import { PhotoLightbox } from "@/components/photo-lightbox"
import { CAR_PHOTOS } from "@/lib/car-data"
import { photoSrc } from "@/lib/car-types"

const MAX_TILT_DEG = 7

/** `--o` is the signed distance from the centre of the fan; CSS derives the 3D pose from it. */
function fanStyle(index: number): CSSProperties {
  const offset = index - (CAR_PHOTOS.length - 1) / 2
  return { "--o": offset, "--abs": Math.abs(offset), "--i": index } as CSSProperties
}

export function PhotoFan() {
  const stageRef = useRef<HTMLUListElement>(null)
  const [selected, setSelected] = useState<number | null>(null)

  const setTilt = (x: number, y: number) => {
    stageRef.current?.style.setProperty("--ry", `${x.toFixed(2)}deg`)
    stageRef.current?.style.setProperty("--rx", `${y.toFixed(2)}deg`)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    setTilt(x * MAX_TILT_DEG * 2, -y * MAX_TILT_DEG * 2)
  }

  return (
    <div className="fan" onPointerMove={handlePointerMove} onPointerLeave={() => setTilt(0, 0)}>
      <ul ref={stageRef} className="fan__stage" aria-label="Ảnh thực tế của xe">
        {CAR_PHOTOS.map((photo, index) => (
          <li key={photo.id} className="fan__item" style={fanStyle(index)}>
            <div className="fan__pose">
              <button
                type="button"
                className="fan__card"
                onClick={() => setSelected(index)}
                aria-label={`Phóng to ảnh: ${photo.title}`}
              >
                <span className="fan__face">
                  <img
                    src={photoSrc(photo, "sm")}
                    alt=""
                    draggable={false}
                    style={{ objectPosition: photo.objectPosition }}
                  />
                  <span className="fan__label">{photo.title}</span>
                </span>
              </button>
            </div>
          </li>
        ))}
      </ul>
      <PhotoLightbox index={selected} onIndexChange={setSelected} />
    </div>
  )
}
