import { Clock, MapPin, Phone } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { CONTACT } from "@/lib/car-data"

const ADDRESS = `${CONTACT.street}, ${CONTACT.city}, ${CONTACT.region}`
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&hl=vi&output=embed`

const DETAILS = [
  { icon: MapPin, label: "Địa chỉ", value: ADDRESS },
  { icon: Phone, label: "Điện thoại, Zalo", value: CONTACT.phoneDisplay },
  { icon: Clock, label: "Giờ xem xe", value: `${CONTACT.hours}, nghỉ ngày lễ` },
] as const

export function LocationSection() {
  return (
    <section id="location" className="section bg-card">
      <div className="wrap">
        <SectionHeading
          eyebrow="Địa chỉ"
          title="Nơi xem xe"
          lead="Bạn nên gọi trước để chủ xe sắp xếp thời gian."
        />
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <iframe
            src={MAP_SRC}
            className="aspect-[4/3] w-full rounded-3xl border sm:aspect-video"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`Bản đồ ${ADDRESS}`}
          />
          <ul className="flex flex-col justify-center gap-8 lg:pl-6">
            {DETAILS.map(detail => (
              <li key={detail.label} className="flex gap-4">
                <span className="icon-tile">
                  <detail.icon className="size-5" />
                </span>
                <div>
                  <p className="text-sm text-muted-foreground">{detail.label}</p>
                  <p className="mt-1 font-semibold">{detail.value}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
