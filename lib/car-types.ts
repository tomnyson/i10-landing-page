export interface CarPhoto {
  id: string
  title: string
  description: string
  width: number
  height: number
  objectPosition?: string
}

export interface SpecItem {
  label: string
  value: string
}

export interface FaqItem {
  question: string
  answer: string
}

export type PhotoSize = "sm" | "lg"

export function photoSrc(photo: CarPhoto, size: PhotoSize): string {
  return `/car/${photo.id}-${size}.webp`
}
