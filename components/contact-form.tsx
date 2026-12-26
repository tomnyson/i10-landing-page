"use client"

import { useState } from "react"
import type { ChangeEvent, FormEvent } from "react"
import { Phone, Send } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { CAR, CONTACT } from "@/lib/car-data"
import { cn } from "@/lib/utils"

interface FormValues {
  name: string
  phone: string
  email: string
  message: string
}

interface SubmitStatus {
  kind: "idle" | "sending" | "success" | "error"
  text: string
}

const EMPTY_FORM: FormValues = { name: "", phone: "", email: "", message: "" }
const IDLE: SubmitStatus = { kind: "idle", text: "" }
const FIELD_CLASS = "mt-2 h-12 rounded-xl bg-background/60 px-4"

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM)
  const [status, setStatus] = useState<SubmitStatus>(IDLE)
  const isSending = status.kind === "sending"

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setValues(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!values.name.trim() || !values.phone.trim()) {
      setStatus({ kind: "error", text: "Vui lòng nhập họ tên và số điện thoại." })
      return
    }

    setStatus({ kind: "sending", text: "Đang gửi…" })
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      const result: { success?: boolean; message?: string } = await response.json()
      if (!result.success) {
        setStatus({ kind: "error", text: result.message ?? "Chưa gửi được. Vui lòng thử lại." })
        return
      }
      setStatus({ kind: "success", text: "Đã gửi. Chủ xe sẽ liên hệ với bạn sớm." })
      setValues(EMPTY_FORM)
    } catch (error: unknown) {
      console.error("Contact form submit failed", error)
      setStatus({
        kind: "error",
        text: `Chưa gửi được. Vui lòng thử lại hoặc gọi ${CONTACT.phoneDisplay}.`,
      })
    }
  }

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="grid gap-10 rounded-[2rem] border bg-[radial-gradient(90%_120%_at_0%_0%,rgb(37_99_235/0.32),transparent_65%),#0b1330] p-6 sm:p-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Đặt lịch xem xe</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-balance md:text-[2.75rem]">
              Để lại số, chủ xe gọi lại cho bạn
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              {CAR.name}, giá {CAR.priceLabel}. Phản hồi trong 30 phút. Cần nhanh hơn thì gọi
              hoặc nhắn Zalo.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={CONTACT.telHref} className="btn btn-ghost">
                <Phone className="size-4" />
                {CONTACT.phoneDisplay}
              </a>
              <a href={CONTACT.zaloHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Chat Zalo
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 text-sm font-semibold">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                Họ và tên *
                <Input name="name" autoComplete="name" required value={values.name} onChange={handleChange} className={FIELD_CLASS} />
              </label>
              <label className="block">
                Số điện thoại *
                <Input name="phone" type="tel" autoComplete="tel" required value={values.phone} onChange={handleChange} className={FIELD_CLASS} />
              </label>
            </div>
            <label className="block">
              Email
              <Input name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} className={FIELD_CLASS} />
            </label>
            <label className="block">
              Lời nhắn
              <Textarea
                name="message"
                value={values.message}
                onChange={handleChange}
                placeholder="Ví dụ: chiều thứ 7 tôi qua xem xe được không?"
                className={cn(FIELD_CLASS, "h-auto min-h-28 py-3")}
              />
            </label>
            <button type="submit" disabled={isSending} className="btn btn-primary w-full">
              <Send className="size-4" />
              {isSending ? "Đang gửi…" : "Gửi thông tin"}
            </button>
            <p
              role="status"
              className={cn(
                "min-h-5 text-center font-medium",
                status.kind === "success" && "text-[#4ade80]",
                status.kind === "error" && "text-destructive",
                status.kind === "sending" && "text-muted-foreground"
              )}
            >
              {status.text}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
