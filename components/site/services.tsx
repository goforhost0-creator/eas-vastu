import { Building2, Factory, GraduationCap, Hotel, Store, Warehouse, type LucideIcon } from 'lucide-react'
import { services, type ServiceIcon } from '@/lib/site'
import { SectionHeader } from './section-header'

const icons: Record<ServiceIcon, LucideIcon> = {
  factory: Factory,
  office: Building2,
  warehouse: Warehouse,
  hotel: Hotel,
  retail: Store,
  institution: GraduationCap,
}

export function Services() {
  return (
    <section id="services" className="relative bg-background">
      <div className="blueprint-grid-light absolute inset-x-0 top-0 h-64 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28">
        <SectionHeader
          eyebrow="Our Services"
          title="Commercial Vastu Specializations"
          description="Tailored spatial energy alignment across key business sectors—fully visible, immediate, zero clicks required."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = icons[s.icon]
            return (
              <li
                key={s.id}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-xl hover:shadow-gold/10"
              >
                <span className="absolute inset-x-0 top-0 h-1 bg-gold" aria-hidden="true" />
                <div className="flex items-start justify-between gap-4">
                  <span className="flex size-14 items-center justify-center rounded-lg bg-ink text-gold ring-1 ring-gold/40 transition-transform group-hover:scale-105">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold leading-snug text-balance">{s.name}</h3>

                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">Key Focus</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {s.focus.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Outcomes">
                  {s.badges.map((b) => (
                    <li
                      key={b}
                      className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-medium text-foreground"
                    >
                      {b}
                    </li>
                  ))}
                </ul>

                <p className="mt-auto border-t border-border pt-5 text-sm font-semibold leading-relaxed text-foreground [margin-top:max(1.5rem,auto)]">
                  {`"${s.callout}"`}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
