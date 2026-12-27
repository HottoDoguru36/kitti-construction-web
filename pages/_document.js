import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="th">
      <Head>
        <link rel="icon" href="/favicon.svg?v=3" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.svg?v=3" />
        <link rel="apple-touch-icon" href="/favicon.svg?v=3" />
        <meta
          name="google-site-verification"
          content="BtihpSb676LyuPgdN1uz4nijflu7Lj6Jfbnmgn73UTU"
        />
      </Head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
