import type { Metadata } from 'minista'
import Hero from '@/sections/Hero'

export const metadata: Metadata = {
  title: 'Home',
}

export default () => {
  return (
    <>
      <div className="container">
        <h1>Home page</h1>
      </div>
      <Hero />
    </>
  )
}
