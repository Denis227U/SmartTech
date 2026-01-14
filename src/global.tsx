import '@/styles'
import type { GlobalProps } from 'minista'
import { Head } from 'minista'
import Header from '@/layouts/Header'
import Content from '@/layouts/Content'
import Footer from '@/layouts/Footer'

export default (props: GlobalProps) => {
  const { children, title } = props

  return (
    <>
      <Head htmlAttributes={{ lang: 'ru' }}>
        <title>Smart Tekhnika | {title}</title>
        <script src="/src/main.ts" type="module" />
      </Head>
      <Header />
      <Content>{children}</Content>
      <Footer />
    </>
  )
}
