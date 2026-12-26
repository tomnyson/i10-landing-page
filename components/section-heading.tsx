import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  lead?: string
  centered?: boolean
}

export function SectionHeading({ eyebrow, title, lead, centered = false }: SectionHeadingProps) {
  return (
    <div className={cn("mb-10 md:mb-14", centered && "text-center")}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-balance md:text-[2.75rem]">
        {title}
      </h2>
      {lead && (
        <p className={cn("mt-4 max-w-xl text-muted-foreground", centered && "mx-auto")}>{lead}</p>
      )}
    </div>
  )
}
