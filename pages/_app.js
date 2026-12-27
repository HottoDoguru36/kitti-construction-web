import '../styles/globals.css'
import { Anuphan, Bai_Jamjuree } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'

const display = Bai_Jamjuree({
  subsets: ['thai', 'latin'],
  weight: ['600', '700'],
  variable: '--font-display',
})
const body = Anuphan({ subsets: ['thai', 'latin'], variable: '--font-body' })

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <div className={`${display.variable} ${body.variable} flex min-h-screen flex-col font-body`}>
        <Component {...pageProps} />
      </div>
      <Analytics />
    </>
  )
}
