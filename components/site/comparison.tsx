import { Check, X } from 'lucide-react'
import { comparison } from '@/lib/site'
import { SectionHeader } from './section-header'

export function Comparison() {
  return (
    <section id="why-us" className="bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="Traditional Vastu vs. Energy Aacharyaa Shilpa"
          description="Traditional Vastu applies generalised rules to everyone. We treat each property as an engineered system with measurable business objectives."
        />

        <div className="mt-14 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse border border-foreground/15 bg-card text-left">
            <caption className="sr-only">Comparison of traditional Vastu and Energy Aacharyaa Shilpa approach</caption>
            <thead>
              <tr>
                <th scope="col" className="w-1/5 border border-foreground/15 px-5 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Criterion
                </th>
                <th scope="col" className="border border-foreground/15 px-5 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Traditional Vastu
                </th>
                <th scope="col" className="border border-gold bg-ink px-5 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  Energy Aacharyaa Shilpa
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.criterion}>
                  <th scope="row" className="border border-foreground/15 px-5 py-5 text-sm font-bold">
                    {row.criterion}
                  </th>
                  <td className="border border-foreground/15 px-5 py-5 text-sm leading-relaxed text-muted-foreground">
                    <span className="flex items-start gap-3">
                      <X className="mt-0.5 size-4 shrink-0 text-muted-foreground/70" aria-hidden="true" />
                      {row.traditional}
                    </span>
                  </td>
                  <td className="border border-x-gold border-y-foreground/15 bg-gold/10 px-5 py-5 text-sm font-medium leading-relaxed">
                    <span className="flex items-start gap-3">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-gold text-ink">
                        <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {row.ours}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
