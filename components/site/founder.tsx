import Image from 'next/image'
import { Award, BookOpen, Compass, Users } from 'lucide-react'

const credentials = [
  { icon: Compass, label: 'Founder & Principal Consultant' },
  { icon: Award, label: 'Certified Jyotish Aacharya' },
  { icon: BookOpen, label: '15+ years of active research' },
  { icon: Users, label: '450+ industrial audits' },
]

const expertise = [
  'Non-destructive Astro Vastu remedies',
  'Commercial & industrial site audits',
  'Colour therapy & elemental balancing',
  'Copper, brass & planetary metal corrections',
  'Promoter-chart based customisation',
  'CEO, developer & enterprise advisory',
]

export function Founder() {
  return (
    <section id="about" className="founder-section relative overflow-hidden">
      <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-20 md:py-28 lg:grid-cols-[.9fr_1.1fr]">
        <div className="founder-art relative mx-auto flex aspect-[.78] w-full max-w-md items-center justify-center">
          <div className="founder-yantra absolute inset-0" aria-hidden="true" />
          <Image
            src="/images/eas-mark.png"
            alt="Vastu compass yantra showing the four cardinal directions"
            width={512}
            height={512}
            className="relative z-10 w-[58%] drop-shadow-xl"
          />
          <div className="founder-caption absolute -bottom-4 left-1/2 z-20 w-[80%] -translate-x-1/2 rounded-xl border px-5 py-4 text-center shadow-lg">
            <p className="font-serif text-lg text-primary">Energy Aacharyaa Shilpa</p>
            <p className="text-xs text-muted-foreground">Vastu &amp; Vedic Astrology Consultant</p>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-deep">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            About the Founder
          </span>
          <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight text-balance text-primary md:text-4xl">
            Guided by a lifetime of Vastu &amp; Jyotish practice
          </h2>
          <div className="founder-divider" aria-hidden="true">◆ ◇ ◆</div>
          <p className="text-lg leading-relaxed text-ink-foreground/90 text-pretty">
            A master Vastu consultant and Vedic astrologer who has worked with CEOs, real-estate developers and
            enterprise owners to align their business outcomes with the spaces they operate from.
          </p>
          <p className="leading-relaxed text-ink-muted text-pretty">
            Unlike rigid consultants who demand demolitions or structural breaking, she specialises in non-destructive
            corrections — studying the promoter&apos;s chart to identify which blocks show up in the property, then
            applying precise colour therapy, copper and brass alignments and planetary metal remedies.
          </p>

          <ul className="founder-credentials grid gap-3 sm:grid-cols-2">
            {credentials.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground">
                <Icon className="size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>

          <div className="founder-expertise rounded-xl border border-gold/30 bg-gold/5 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Core Expertise</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {expertise.map((e) => (
                <li key={e} className="flex items-start gap-2.5 text-sm leading-relaxed">
                  <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
