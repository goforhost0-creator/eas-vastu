import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })
const cinzel = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '600', '700'], style: ['normal', 'italic'], variable: '--font-cinzel' })

export const metadata: Metadata = {
  title: 'Energy Aacharyaa Shilpa | Engineering-Backed Commercial & Industrial Vastu',
  description:
    'Scientific, zero-demolition Vastu for factories, corporate headquarters, warehouses, hotels, retail showrooms, hospitals and institutions. 15+ years, 450+ industrial audits.',
  generator: 'v0.app',
  icons: {
    icon: '/images/eas-mark.png',
    apple: '/images/eas-mark.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0b0f19',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`bg-background ${jakarta.variable} ${cinzel.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
