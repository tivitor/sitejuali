import type { Metadata, Viewport } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'J U A L I Store - Curadoria com Amor',
  description:
    'Moda feminina com curadoria. Peças escolhidas a dedo, atendimento rápido no WhatsApp e envio para todo o Brasil.',
  keywords: ['moda feminina', 'curadoria', 'boutique', 'Bocaiúva', 'WhatsApp'],
  openGraph: {
    title: 'J U A L I Store - Curadoria com Amor',
    description:
      'Moda feminina com curadoria. Peças escolhidas a dedo, atendimento rápido no WhatsApp e envio para todo o Brasil.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#f5f3ef',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
