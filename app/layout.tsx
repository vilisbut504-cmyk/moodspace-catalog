import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'MoodSpace — Каталог картин для интерьера',
    template: '%s | MoodSpace',
  },
  description: 'Крупноформатные картины от 80×120 до 120×240 см. Подбор по комнате, стилю, цвету и настроению. Производство 3–7 дней.',
  keywords: ['картины для интерьера', 'крупноформатные картины', 'картины под заказ', 'интерьерное искусство'],
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: 'MoodSpace',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="bg-cream text-dark font-body antialiased">
        {children}
      </body>
    </html>
  )
}
