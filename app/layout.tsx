import { Footer } from '@/components/Content'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import Header from '@/components/Header'
import { provider } from '@/lib/provider'
const display = localFont({
  src: '../node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--display',
})
const mono = localFont({
  src: '../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2',
  weight: '500',
  variable: '--mono',
})
const text = localFont({
  src: '../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2',
  weight: '300 700',
  variable: '--text',
})
export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await provider.content.settings()
  return {
    metadataBase: new URL('https://smogcoders.com'),
    title: { default: seo.title, template: '%s — Smog Coders' },
    description: seo.description,
  }
}
const init =
  "try{document.documentElement.dataset.view=sessionStorage.getItem('studio-view')==='how'?'how':'see'}catch{}"
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const studio = await provider.content.settings()
  return (
    <html
      lang="en-UG"
      className={display.variable + ' ' + mono.variable + ' ' + text.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: init }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header links={studio.navigation} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
