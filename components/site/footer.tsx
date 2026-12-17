import { contact, navLinks, services } from '@/lib/site'
import { Logo } from './logo'

export function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
            Engineering-backed, zero-demolition Vastu for commercial and industrial properties across India and
            abroad.
          </p>
        </div>
        <FooterCol title="Explore" className="lg:col-span-2">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-ink-foreground/80 transition-colors hover:text-gold">
                {l.label}
              </a>
            </li>
          ))}
        </FooterCol>
        <FooterCol title="Services" className="lg:col-span-3">
          {services.map((s) => (
            <li key={s.id}>
              <a href="#services" className="text-sm text-ink-foreground/80 transition-colors hover:text-gold">
                {s.name}
              </a>
            </li>
          ))}
        </FooterCol>
        <FooterCol title="Contact" className="lg:col-span-3">
          <li>
            <a href={`mailto:${contact.email}`} className="break-all text-sm text-ink-foreground/80 hover:text-gold">
              {contact.email}
            </a>
          </li>
          <li>
            <a href={`tel:${contact.phoneHref}`} className="text-sm text-ink-foreground/80 hover:text-gold">
              {contact.phone}
            </a>
          </li>
          <li className="text-sm text-ink-muted">{contact.location}</li>
        </FooterCol>
      </div>
      <div className="border-t border-ink-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-ink-muted sm:flex-row">
          <span>{`© ${new Date().getFullYear()} Energy Aacharyaa Shilpa. All rights reserved.`}</span>
          <span className="uppercase tracking-[0.2em] text-gold">Zero Demolition · Measurable Alignment</span>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`flex flex-col gap-4 ${className ?? ''}`}>
      <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{title}</h3>
      <ul className="flex flex-col gap-3">{children}</ul>
    </div>
  )
}
