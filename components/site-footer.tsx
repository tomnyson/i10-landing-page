import { BrandMark } from "@/components/navigation"
import { CONTACT } from "@/lib/car-data"

export function SiteFooter() {
  return (
    <footer className="border-t py-12">
      <div className="wrap flex flex-col gap-8 text-sm text-muted-foreground sm:flex-row sm:items-end sm:justify-between">
        <div className="text-foreground">
          <BrandMark />
          <p className="mt-5 text-muted-foreground">
            © {new Date().getFullYear()} Hyundai Grand i10 Sales
          </p>
        </div>
        <address className="space-y-2 not-italic sm:text-right">
          <p>{CONTACT.street}, {CONTACT.city}, {CONTACT.region}</p>
          <p><a className="hover:text-foreground" href={CONTACT.telHref}>{CONTACT.phoneDisplay}</a></p>
          <p><a className="hover:text-foreground" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
        </address>
      </div>
    </footer>
  )
}
