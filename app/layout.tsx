import type { Metadata } from 'next'
import { Noto_Sans_JP } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: '得トクサロン | 食べて稼ぐ新しい副業のカタチ',
  description: 'グルメSNSを活用して美味しいご飯を無料で楽しみながら収入を得る。お金を払って食べる時代は終わり。食べて稼ごう。',
  keywords: '副業, グルメ, SNS, インフルエンサー, 食費削減, 在宅ワーク',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" className="scroll-smooth">
      <body className={notoSansJP.className}>
        <Header />
        {children}
      </body>
    </html>
  )
}