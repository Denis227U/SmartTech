import '@/styles'
import type { GlobalProps } from 'minista'
import { Head } from 'minista'
import Header from '@/layouts/Header'
import Content from '@/layouts/Content'
import Footer from '@/layouts/Footer'

import '/node_modules/swiper/swiper.scss'
import '/node_modules/swiper/modules/pagination/pagination.scss'
import '/node_modules/swiper/modules/effect-fade/effect-fade.scss'

import 'nouislider/dist/nouislider.css'

import 'leaflet/dist/leaflet.css'

export default (props: GlobalProps) => {
  const { children, title, url } = props

  return (
    <>
      <Head htmlAttributes={{ lang: 'ru' }}>
        <title>Smart Tekhnika | {title}</title>
        <script src="/src/main.ts" type="module" />

        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/favicons/favicon.svg" type="image/svg+xml" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/favicons/apple-touch-icon.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
      </Head>
      <Header url={url} />
      <Content>{children}</Content>
      <Footer />
    </>
  )
}
