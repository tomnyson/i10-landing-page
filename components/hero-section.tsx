import { Phone } from "lucide-react"
import { PhotoFan } from "@/components/photo-fan"
import { CAR, CONTACT } from "@/lib/car-data"

const HERO_STATS = [
  { value: "2020", label: "Năm sản xuất" },
  { value: CAR.odometerLabel, label: "ODO thật" },
  { value: "1.2 AT", label: "Số tự động" },
] as const

export function HeroSection() {
  return (
    <section id="hero" className="hero">
      <div className="hero__backdrop" aria-hidden="true">
        <img src="/car/phiatruoc-lg.webp" alt="" />
      </div>
      <div className="stars stars--far" aria-hidden="true" />
      <div className="stars stars--near" aria-hidden="true" />

      <div className="wrap">
        <p className="text-sm font-medium text-muted-foreground">
          Chính chủ bán tại Buôn Ma Thuột
        </p>
        <h1 className="mt-3 text-[2.5rem] font-bold leading-[1.1] tracking-tight text-balance sm:text-6xl">
          Hyundai Grand <span className="whitespace-nowrap"><span className="text-bright">i10</span> 2020</span>
        </h1>
        <p className="mt-4 text-3xl font-bold sm:text-4xl">
          {CAR.priceLabel}
          <s className="ml-3 text-lg font-medium text-muted-foreground">{CAR.oldPriceLabel}</s>
        </p>
        <p className="mx-auto mt-4 max-w-[52ch] text-muted-foreground">
          Bản 1.2 số tự động, màu vàng cát. Không đâm đụng, không ngập nước, bảo dưỡng
          chính hãng, sang tên trong ngày.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={CONTACT.telHref} className="btn btn-primary">
            <Phone className="size-4" />
            Gọi {CONTACT.phoneDisplay}
          </a>
          <a href="#contact" className="btn btn-ghost">
            Đặt lịch xem xe
          </a>
        </div>
      </div>

      <PhotoFan />

      <dl className="wrap mt-6 flex justify-center divide-x divide-white/15">
        {HERO_STATS.map(stat => (
          <div key={stat.label} className="flex flex-col-reverse justify-end px-4 sm:px-9">
            <dt className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</dt>
            <dd className="whitespace-nowrap text-xl font-bold sm:text-3xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
