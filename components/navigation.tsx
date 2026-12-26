"use client"

import { useEffect, useState } from "react"
import { Menu, Phone, X } from "lucide-react"
import { CONTACT } from "@/lib/car-data"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { id: "hero", label: "Trang chủ" },
  { id: "benefits", label: "Ưu điểm" },
  { id: "gallery", label: "Hình ảnh" },
  { id: "specs", label: "Thông số" },
  { id: "social-proof", label: "Đánh giá" },
  { id: "faq", label: "Hỏi đáp" },
  { id: "location", label: "Địa chỉ" },
] as const

function useActiveSection(): string {
  const [active, setActive] = useState<string>(NAV_ITEMS[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.find(entry => entry.isIntersecting)
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    NAV_ITEMS.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  return active
}

export function BrandMark() {
  return (
    <span className="block text-left leading-none">
      <span className="block text-lg font-bold tracking-tight">
        Grand <span className="text-bright">i10</span>
      </span>
      <span className="mt-1 block text-[0.65rem] font-medium text-muted-foreground">
        Hyundai, đời 2020
      </span>
    </span>
  )
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const active = useActiveSection()

  const linkClass = (id: string) =>
    cn(
      "rounded-full border border-transparent px-3.5 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground",
      active === id && "border-white/15 bg-white/[0.07] text-foreground"
    )

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <nav aria-label="Điều hướng chính" className="wrap">
        <div className="flex h-[var(--bar-height)] items-center justify-between">
          <a href="#hero" aria-label="Về đầu trang">
            <BrandMark />
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map(item => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={linkClass(item.id)}
                aria-current={active === item.id ? "true" : undefined}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a href={CONTACT.telHref} className="btn btn-primary hidden !min-h-10 !px-5 !py-2 text-sm lg:inline-flex">
            <Phone className="size-4" />
            Gọi ngay
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(open => !open)}
            className="icon-btn lg:!hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Đóng menu" : "Mở menu"}
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {isOpen && (
          <div id="mobile-menu" className="flex flex-col gap-1 pb-5 lg:hidden">
            {NAV_ITEMS.map(item => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setIsOpen(false)}
                className={cn(linkClass(item.id), "py-3")}
              >
                {item.label}
              </a>
            ))}
            <a href={CONTACT.telHref} className="btn btn-primary mt-2">
              <Phone className="size-4" />
              Gọi {CONTACT.phoneDisplay}
            </a>
          </div>
        )}
      </nav>
    </header>
  )
}
