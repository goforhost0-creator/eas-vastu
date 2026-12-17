import { caseStudies } from '@/lib/site'
import { SectionHeader } from './section-header'

const rows = [
  { key: 'challenge', label: 'Challenge' },
  { key: 'remedy', label: 'Remedy' },
  { key: 'outcome', label: 'Outcome' },
] as const

export function CaseStudies() {
  return (
    <section id="case-studies" className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 md:py-28">
        <SectionHeader
          eyebrow="Case Studies"
          title="Representative commercial engagements"
          description="How the protocol plays out on real business problems — always without breaking a wall."
        />

        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {caseStudies.map((c) => (
            <li key={c.title} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              <div className="flex flex-col gap-2 bg-ink px-7 py-6 text-ink-foreground">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{c.sector}</span>
                <h3 className="text-xl font-bold">{c.title}</h3>
              </div>
              <dl className="flex flex-1 flex-col">
                {rows.map((r) => (
                  <div
                    key={r.key}
                    className={`flex flex-col gap-1.5 border-b border-border px-7 py-5 last:border-b-0 ${
                      r.key === 'outcome' ? 'flex-1 bg-gold/10' : ''
                    }`}
                  >
                    <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">{r.label}</dt>
                    <dd className="text-sm leading-relaxed text-muted-foreground">{c[r.key]}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
