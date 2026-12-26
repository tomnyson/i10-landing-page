import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { MessageCircle } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { CONTACT, FAQS } from "@/lib/car-data"

export function FAQSection() {
  return (
    <section id="faq" className="section">
      <div className="wrap grid gap-x-16 lg:grid-cols-[1fr_1.6fr]">
        <div className="mb-10 lg:mb-0">
          <SectionHeading
            eyebrow="Hỏi đáp"
            title="Câu hỏi thường gặp"
            lead="Chưa thấy câu trả lời bạn cần? Nhắn Zalo để hỏi trực tiếp chủ xe."
          />
          <a href={CONTACT.zaloHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost -mt-4">
            <MessageCircle className="size-4" />
            Chat Zalo
          </a>
        </div>
        <Accordion type="single" collapsible defaultValue="item-0" className="border-t">
          {FAQS.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`} className="border-b last:border-b">
              <AccordionTrigger className="py-5 text-base font-semibold hover:text-bright hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-[0.95rem] leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
