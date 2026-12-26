import { Star } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const TESTIMONIALS = [
  {
    name: "Anh Minh",
    place: "Quận 7",
    rating: 5,
    text: "Mua xe tháng 3, đến giờ chạy 15k km không có vấn đề gì. Máy êm, tiết kiệm xăng thật sự!",
  },
  {
    name: "Chị Lan",
    place: "Bình Tân",
    rating: 5,
    text: "Seller rất uy tín, xe đúng như mô tả. Con số ODO thật 100%, giấy tờ minh bạch.",
  },
  {
    name: "Anh Tuấn",
    place: "Thủ Đức",
    rating: 5,
    text: "Xe chạy 8 tháng rồi, bảo dưỡng 1 lần duy nhất. Rất hài lòng với quyết định này!",
  },
] as const

const STATS = [
  { value: "1.200+", label: "Khách hàng tin tưởng" },
  { value: "98%", label: "Hài lòng sau mua" },
  { value: "24h", label: "Hỗ trợ sau bán" },
] as const

export function SocialProofSection() {
  return (
    <section id="social-proof">
      <div className="section bg-card">
        <div className="wrap">
          <SectionHeading eyebrow="Đánh giá" title="Khách hàng nói gì" />
          <div className="grid gap-4 md:grid-cols-3">
            {TESTIMONIALS.map(item => (
              <figure key={item.name} className="flex flex-col rounded-2xl bg-white/[0.04] p-7">
                <div className="flex gap-1 text-[#ffc83d]" role="img" aria-label={`${item.rating} trên 5 sao`}>
                  {Array.from({ length: item.rating }, (_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mb-6 mt-5 leading-relaxed">“{item.text}”</blockquote>
                <figcaption className="mt-auto text-sm">
                  <span className="block font-bold">{item.name}</span>
                  <span className="text-muted-foreground">{item.place}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
      <div className="border-y bg-[#0b1a42] py-12">
        <dl className="wrap grid gap-8 text-center sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/15">
          {STATS.map(stat => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="text-4xl font-bold">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
