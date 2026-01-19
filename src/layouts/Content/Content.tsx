import ModalSignin from '@/sections/ModalSignin'
import ModalSignup from '@/sections/ModalSignup'
import ModalSearch from '@/sections/ModalSearch'
import './Content.scss'
import type { TContentProps } from './types'

export default (props: TContentProps) => {
  const { children } = props

  return (
    <>
      <main className="content">{children}</main>

      <ModalSignin />
      <ModalSignup />
      <ModalSearch />
    </>
  )
}
