import ModalSignin from '@/sections/ModalSignin'
import ModalSignup from '@/sections/ModalSignup'
import ModalSearch from '@/sections/ModalSearch'
import MobilePanel from '@/sections/MobilePanel'
import './Content.scss'
import type { TContentProps } from './types'

export default (props: TContentProps) => {
  const { children, url } = props

  return (
    <>
      <main className="content">{children}</main>

      <ModalSignin />
      <ModalSignup />
      <ModalSearch />

      <MobilePanel url={url} />
    </>
  )
}
