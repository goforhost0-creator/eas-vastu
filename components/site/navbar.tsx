'use client'

import { useState } from 'react'
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import { contact } from '@/lib/site'
import { Logo } from './logo'

const navLinks = [
  { label: 'Verticals', href: '#services' },
  { label: 'Methodology', href: '#methodology' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-gold/15 bg-ink/80 text-ink-foreground backdrop-blur-xl">
      <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3">
        <Logo />
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-ink-foreground/80 transition-colors hover:text-gold"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href={`tel:${contact.phoneHref}`} className="hidden items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary xl:flex">
          <Phone className="size-4 text-gold-deep" aria-hidden="true" />
          {contact.phone}
        </a>
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-ink shadow-[0_0_24px_-6px] shadow-gold/60 transition-transform hover:-translate-y-0.5 lg:inline-flex"
        >
          Book Consultation
        </a>
        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-md border border-gold/30 text-gold lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-ink-border bg-ink px-4 pb-6 lg:hidden">
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href} className="border-b border-ink-border">
                <a href={l.href} onClick={() => setOpen(false)} className="block py-4 font-medium">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-5 block rounded-md bg-gold py-3 text-center font-semibold text-ink"
          >
            Book Consultation
          </a>
        </div>
      )}
    </header>
  )
}
