import { Calendar, FileText, Fuel, Gauge, Palette, Shield } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { CAR } from "@/lib/car-data"

const BENEFITS = [
  {
    icon: Gauge,
    title: `ODO thật ${CAR.odometerLabel}`,
    description: "Có hóa đơn và sổ bảo dưỡng chính hãng để đối chiếu.",
  },
  {
    icon: Shield,
    title: "Cam kết hoàn tiền 100%",
    description: "Phát hiện đâm đụng, ngập nước hoặc chỉnh ODO thì hoàn tiền ngay.",
  },
  {
    icon: FileText,
    title: "Sang tên trong ngày",
    description: "Giấy tờ gốc đầy đủ, không vay ngân hàng, không phạt nguội.",
  },
  {
    icon: Calendar,
    title: "Đời 2020, còn mới 95%",
    description: "Trang bị đầy đủ, nội thất giữ gìn kỹ.",
  },
  {
    icon: Fuel,
    title: "Tiết kiệm 3.8L/100km",
    description: "Tiền xăng khoảng 300k mỗi tháng nếu đi lại hằng ngày.",
  },
  {
    icon: Palette,
    title: "Màu vàng cát ít gặp",
    description: "Ít lộ bụi bẩn và dễ nhận ra trên đường.",
  },
] as const

export function BenefitsSection() {
  return (
    <section id="benefits" className="section">
      <div className="wrap">
        <SectionHeading
          eyebrow="Ưu điểm"
          title="Vì sao nên chọn chiếc xe này"
          lead="Những điều bạn có thể tự kiểm tra khi đến xem xe."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(benefit => (
            <div key={benefit.title} className="panel p-6 sm:p-7">
              <span className="icon-tile">
                <benefit.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{benefit.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
