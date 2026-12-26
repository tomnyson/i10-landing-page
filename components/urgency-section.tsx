import { ArrowRight, Check, Eye, Handshake } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { CAR, CONTACT } from "@/lib/car-data"

const OPTIONS = [
  {
    icon: Eye,
    title: "Xem xe và lái thử",
    text: "Đến tận nơi kiểm tra máy móc, nội thất và giấy tờ trước khi quyết định.",
    points: [
      `Xem xe tại ${CONTACT.street}, ${CONTACT.city}`,
      "Lái thử miễn phí",
      "Đối chiếu sổ bảo dưỡng và ODO",
    ],
    cta: "Đặt lịch xem xe",
    className: "bg-[#11234a]",
  },
  {
    icon: Handshake,
    title: `Đặt cọc ${CAR.depositLabel}`,
    text: `Chỉ có một chiếc. Đặt cọc để giữ xe với giá ${CAR.priceLabel}.`,
    points: [
      "Hoàn cọc 100% nếu không hài lòng",
      "Giao xe trong vòng 24 giờ",
      "Sang tên trong ngày tại phòng công chứng",
    ],
    cta: "Liên hệ đặt cọc",
    className: "bg-[#171c2b]",
  },
] as const

export function UrgencySection() {
  return (
    <section id="urgency" className="section bg-card">
      <div className="wrap">
        <SectionHeading
          eyebrow="Bắt đầu từ đâu"
          title={<>Xem xe trước<br />hoặc đặt cọc giữ xe</>}
          lead="Làm việc trực tiếp với chủ xe, không qua môi giới."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {OPTIONS.map(option => (
            <div key={option.title} className={`flex flex-col rounded-3xl p-7 sm:p-10 ${option.className}`}>
              <span className="icon-tile !bg-primary !text-white">
                <option.icon className="size-5" />
              </span>
              <h3 className="mt-7 text-2xl font-bold sm:text-3xl">{option.title}</h3>
              <p className="mt-3 text-muted-foreground">{option.text}</p>
              <ul className="mb-8 mt-6 space-y-3 text-[0.95rem]">
                {option.points.map(point => (
                  <li key={point} className="flex gap-3">
                    <Check className="mt-0.5 size-5 shrink-0 text-bright" />
                    {point}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="mt-auto inline-flex items-center gap-2 font-semibold text-bright hover:underline">
                {option.cta}
                <ArrowRight className="size-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
