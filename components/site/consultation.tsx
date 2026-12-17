'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { contact, services } from '@/lib/site'
import { SectionHeader } from './section-header'

type Fields = { name: string; company: string; propertyType: string; city: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const initial: Fields = { name: '', company: '', propertyType: '', city: '', message: '' }

const propertyItems = Object.fromEntries(services.map((v) => [v.id, v.name]))

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Enter your full name.'
  if (f.company.trim().length < 2) e.company = 'Enter your company name.'
  if (!f.propertyType) e.propertyType = 'Select a property type.'
  if (f.city.trim().length < 2) e.city = 'Enter the site city.'
  if (f.message.trim().length < 10) e.message = 'Add a few details (min. 10 characters).'
  if (f.message.length > 1000) e.message = 'Keep it under 1000 characters.'
  return e
}

export function Consultation() {
  const [fields, setFields] = useState<Fields>(initial)
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const errors = validate(fields)

  const set = (key: keyof Fields) => (value: string) => setFields((f) => ({ ...f, [key]: value }))
  const touch = (key: keyof Fields) => () => setTouched((t) => ({ ...t, [key]: true }))
  const show = (key: keyof Fields) => touched[key] && errors[key]
  const valid = (key: keyof Fields) => touched[key] && !errors[key]

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setTouched({ name: true, company: true, propertyType: true, city: true, message: true })
    if (Object.keys(errors).length > 0) return

    const subject = `Site Audit Request — ${fields.company}`
    const body = [
      `Name: ${fields.name}`,
      `Company: ${fields.company}`,
      `Property Type: ${propertyItems[fields.propertyType]}`,
      `City: ${fields.city}`,
      '',
      fields.message,
    ].join('\n')
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  const fieldClass = (key: keyof Fields) =>
    `h-11 rounded-lg bg-background ${valid(key) ? 'border-gold' : ''}`

  return (
    <section id="contact" className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-4 py-20 md:py-28">
        <SectionHeader
          eyebrow="Book a Site Audit"
          title="Schedule your commercial Vastu audit"
          description="Share the basics of your property. We will call you back with the drawings we need and a site visit schedule."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <aside className="flex flex-col overflow-hidden rounded-2xl bg-ink text-ink-foreground shadow-lg lg:col-span-5">
            <div className="flex flex-col gap-1 border-b border-ink-border p-6 md:p-8">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">Direct Line</span>
              <span className="font-serif text-2xl font-semibold">Energy Aacharyaa Shilpa</span>
            </div>
            <ul className="flex flex-col">
              <li className="border-b border-ink-border">
                <a href={`tel:${contact.phoneHref}`} className="flex items-center gap-4 p-6 transition-colors hover:bg-ink-border/40 md:px-8">
                  <Phone className="size-4 text-gold" aria-hidden="true" />
                  <span className="flex flex-col">
                    <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">Phone</span>
                    <span className="text-lg">{contact.phone}</span>
                  </span>
                </a>
              </li>
              <li className="border-b border-ink-border">
                <a href={`mailto:${contact.email}`} className="flex items-center gap-4 p-6 transition-colors hover:bg-ink-border/40 md:px-8">
                  <Mail className="size-4 text-gold" aria-hidden="true" />
                  <span className="flex min-w-0 flex-col">
                    <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">Email</span>
                    <span className="break-all">{contact.email}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-4 border-b border-ink-border p-6 md:px-8">
                <MapPin className="size-4 text-gold" aria-hidden="true" />
                <span className="flex flex-col">
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">Office</span>
                  <span>{contact.location}</span>
                </span>
              </li>
            </ul>
            <div className="flex flex-col gap-4 p-6 md:p-8">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">Service Areas</span>
              <ul className="flex flex-col gap-3">
                {contact.serviceAreas.map((a) => (
                  <li key={a} className="flex items-center gap-3 text-sm">
                    <span className="size-1.5 rotate-45 bg-gold" aria-hidden="true" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="rounded-2xl border border-gold/40 bg-card shadow-sm lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center gap-4 p-8 md:p-12" role="status">
                <CheckCircle2 className="size-8 text-gold" aria-hidden="true" />
                <h3 className="font-serif text-3xl font-semibold text-primary">Your email draft is ready.</h3>
                <p className="max-w-md leading-relaxed text-muted-foreground">
                  {"We've opened your mail app with the audit request pre-filled. Send it to complete your booking, or reach us directly at "}
                  <a className="underline underline-offset-4" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFields(initial)
                    setTouched({})
                    setSubmitted(false)
                  }}
                  className="mt-2 rounded-md border-2 border-gold px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-gold"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} className="grid gap-6 p-6 md:grid-cols-2 md:p-10">
                <Field id="name" label="Full Name" error={show('name')}>
                  <Input
                    id="name"
                    autoComplete="name"
                    value={fields.name}
                    onChange={(e) => set('name')(e.target.value)}
                    onBlur={touch('name')}
                    aria-invalid={!!show('name')}
                    aria-describedby={show('name') ? 'name-error' : undefined}
                    className={fieldClass('name')}
                  />
                </Field>
                <Field id="company" label="Company Name" error={show('company')}>
                  <Input
                    id="company"
                    autoComplete="organization"
                    value={fields.company}
                    onChange={(e) => set('company')(e.target.value)}
                    onBlur={touch('company')}
                    aria-invalid={!!show('company')}
                    aria-describedby={show('company') ? 'company-error' : undefined}
                    className={fieldClass('company')}
                  />
                </Field>
                <Field id="propertyType" label="Commercial Property Type" error={show('propertyType')}>
                  <Select
                    items={propertyItems}
                    value={fields.propertyType || null}
                    onValueChange={(v) => {
                      set('propertyType')((v as string) ?? '')
                      touch('propertyType')()
                    }}
                  >
                    <SelectTrigger
                      id="propertyType"
                      aria-invalid={!!show('propertyType')}
                      aria-describedby={show('propertyType') ? 'propertyType-error' : undefined}
                      onBlur={touch('propertyType')}
                      className={`w-full ${fieldClass('propertyType')} data-[size=default]:h-11`}
                    >
                      <SelectValue placeholder="Select property type" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((v) => (
                        <SelectItem key={v.id} value={v.id}>
                          {v.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field id="city" label="City" error={show('city')}>
                  <Input
                    id="city"
                    autoComplete="address-level2"
                    value={fields.city}
                    onChange={(e) => set('city')(e.target.value)}
                    onBlur={touch('city')}
                    aria-invalid={!!show('city')}
                    aria-describedby={show('city') ? 'city-error' : undefined}
                    className={fieldClass('city')}
                  />
                </Field>
                <Field id="message" label="Message" error={show('message')} className="md:col-span-2">
                  <Textarea
                    id="message"
                    rows={5}
                    maxLength={1000}
                    placeholder="Site area, number of floors, current business challenges..."
                    value={fields.message}
                    onChange={(e) => set('message')(e.target.value)}
                    onBlur={touch('message')}
                    aria-invalid={!!show('message')}
                    aria-describedby={show('message') ? 'message-error' : undefined}
                    className={`min-h-32 rounded-lg bg-background ${valid('message') ? 'border-gold' : ''}`}
                  />
                </Field>
                <div className="flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center md:col-span-2">
                  <p className="text-sm text-muted-foreground">
                    {`${5 - Object.keys(errors).length} / 5 fields complete`}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-gold px-7 py-3.5 font-semibold text-ink shadow-[0_0_28px_-8px] shadow-gold transition-transform hover:-translate-y-0.5"
                  >
                    Request Site Audit
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string
  label: string
  error?: string | false
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={`flex flex-col gap-2 ${className ?? ''}`}>
      <Label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
