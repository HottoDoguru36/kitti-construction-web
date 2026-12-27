import '../styles/globals.css'
import { Anuphan, Bai_Jamjuree } from 'next/font/google'
import PageTransition from '../components/PageTransition'
import { useScrollReveal } from '../lib/useScrollReveal'
import { Analytics } from '@vercel/analytics/next'

const display = Bai_Jamjuree({
  subsets: ['thai', 'latin'],
  weight: ['600', '700'],
  variable: '--font-display',
})
const body = Anuphan({ subsets: ['thai', 'latin'], variable: '--font-body' })

export default function MyApp({ Component, pageProps, router }) {
  useScrollReveal(router.asPath.split('#')[0])

  return (
    <>
      <div className={`${display.variable} ${body.variable} flex min-h-screen flex-col font-body`}>
        <PageTransition>
          <Component {...pageProps} />
        </PageTransition>
      </div>
      <Analytics />
    </>
  )
}
