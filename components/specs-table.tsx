import { SectionHeading } from "@/components/section-heading"
import { SPECS } from "@/lib/car-data"

export function SpecsTable() {
  return (
    <section id="specs" className="section">
      <div className="wrap grid gap-x-16 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading
          eyebrow="Thông số"
          title="Thông số kỹ thuật"
          lead="Thông tin của đúng chiếc xe đang bán."
        />
        <dl className="divide-y border-y">
          {SPECS.map(spec => (
            <div key={spec.label} className="grid grid-cols-[2fr_3fr] gap-4 py-4">
              <dt className="text-muted-foreground">{spec.label}</dt>
              <dd className="font-semibold">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
