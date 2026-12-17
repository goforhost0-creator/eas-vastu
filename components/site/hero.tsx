import Image from 'next/image'
import { ArrowRight, Sparkles } from 'lucide-react'
import { stats } from '@/lib/site'

export function Hero() {
  return (
    <section id="home" className="hero-showcase relative overflow-hidden bg-background text-foreground">
      <div className="blueprint-grid-light absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-5 pb-10 pt-14 md:px-8 md:pb-16 md:pt-20 lg:min-h-[690px] lg:grid-cols-[1.05fr_.95fr] lg:gap-4 lg:px-12">
        <div className="animate-rise z-10 flex flex-col items-start">
          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-card px-4 py-2 text-xs font-semibold text-primary sm:text-sm">
            <Sparkles className="size-4 text-gold-deep" aria-hidden="true" />
            Commercial &amp; Industrial Vastu Consultancy
          </span>
          <h1 className="max-w-[670px] font-serif text-[clamp(2.9rem,5.4vw,4.8rem)] font-medium leading-[1.03] tracking-[-.035em] text-primary">
            Ancient Vastu<br />wisdom for<br /><em className="font-normal text-gold-deep">prosperous</em><br />businesses.
          </h1>
          <p className="mt-7 max-w-[660px] text-base leading-[1.75] text-muted-foreground sm:text-lg">
            Bring the five elements into balance in your factory, office or showroom. Directions, energy zones and placements are corrected through colour, metal and elemental remedies — without breaking a single wall.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-md transition-transform hover:-translate-y-0.5">
              Book Site Consultation <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#services" className="inline-flex items-center gap-2 rounded-full border-2 border-gold px-7 py-3.5 font-semibold text-primary transition-colors hover:bg-gold/10">
              Explore Services
            </a>
          </div>
          <dl className="mt-9 grid w-full max-w-[660px] grid-cols-3 border-t border-border pt-5">
            {stats.slice(0, 3).map((s, i) => (
              <div key={s.label} className={`flex flex-col gap-1 ${i ? 'border-l border-border pl-4 sm:pl-6' : ''}`}>
                <dd className="font-serif text-2xl font-semibold text-primary sm:text-3xl">{i === 1 ? '10,000+' : i === 2 ? '0' : '15+'}</dd>
                <dt className="text-xs text-muted-foreground sm:text-sm">{i === 0 ? 'Years of practice' : i === 1 ? 'Consultations' : 'Demolition needed'}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-art relative mx-auto aspect-square w-full max-w-[540px]">
          <div className="hero-mandala absolute inset-[2%] rounded-full" aria-hidden="true" />
          <div className="hero-photo absolute inset-[16%_23%] flex items-center justify-center overflow-hidden rounded-[46%_46%_0_0] border-[5px] border-gold-deep bg-[#681918]">
            <Image src="/images/eas-mark.png" alt="Vastu compass yantra showing the four cardinal directions" fill priority sizes="(min-width: 1024px) 300px, 60vw" className="object-contain p-5" />
          </div>
          <div className="hero-caption absolute bottom-[6%] left-[2%] rounded-xl border border-gold/50 bg-card px-5 py-3 shadow-lg">
            <p className="font-serif text-base font-semibold text-primary">Pancha Bhoota</p>
            <p className="text-xs text-muted-foreground">Five-element balancing</p>
          </div>
        </div>
      </div>
    </section>
  )
}
