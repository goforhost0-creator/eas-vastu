export function SectionHeader({
  eyebrow,
  title,
  description,
  tone = 'light',
}: {
  eyebrow: string
  title: string
  description?: string
  tone?: 'light' | 'dark'
}) {
  const dark = tone === 'dark'
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
      <span
        className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] ${
          dark ? 'text-gold' : 'text-gold-deep'
        }`}
      >
        <span className="h-px w-8 bg-gold" aria-hidden="true" />
        {eyebrow}
        <span className="h-px w-8 bg-gold" aria-hidden="true" />
      </span>
      <h2
        className={`text-3xl font-bold leading-tight tracking-tight text-balance md:text-5xl ${
          dark ? 'text-ink-foreground' : 'text-foreground'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl leading-relaxed text-pretty ${dark ? 'text-ink-muted' : 'text-muted-foreground'}`}>
          {description}
        </p>
      )}
    </div>
  )
}
