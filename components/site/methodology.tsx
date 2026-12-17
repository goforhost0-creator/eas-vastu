import { steps } from '@/lib/site'
import { SectionHeader } from './section-header'

export function Methodology() {
  return (
    <section id="methodology" className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28">
        <SectionHeader
          tone="dark"
          eyebrow="Engineering Methodology"
          title="A four-stage protocol. Logical, measurable, repeatable."
          description="The same structured sequence is applied to every engagement — from a single showroom to a multi-acre manufacturing campus."
        />

        <ol className="relative mt-16 grid gap-10 lg:grid-cols-4 lg:gap-6">
          <span
            className="absolute left-7 top-7 hidden h-px w-[calc(100%-3.5rem)] bg-gradient-to-r from-gold via-gold/50 to-gold lg:block"
            aria-hidden="true"
          />
          <span className="absolute bottom-7 left-7 top-7 w-px bg-gold/40 lg:hidden" aria-hidden="true" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-6 lg:flex-col">
              <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-ink text-lg font-bold text-gold shadow-[0_0_24px_-4px] shadow-gold/50">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-3 rounded-xl border border-ink-border bg-ink-raised/80 p-6 backdrop-blur transition-colors hover:border-gold/50">
                <h3 className="text-lg font-bold leading-snug text-balance">{s.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">{s.body}</p>
                <span className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">{s.output}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
