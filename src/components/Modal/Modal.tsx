import './Modal.scss'
import clsx from 'clsx'
import type { ModalFooterProps, ModalFormProps, ModalProps } from './types'

const Footer = (props: ModalFooterProps) => {
  const { children } = props

  return <div className="modal__footer">{children}</div>
}

const Form = (props: ModalFormProps) => {
  const { className, children, action, ...rest } = props

  return (
    <form action={action} className={clsx('modal__form', className)} {...rest}>
      {children}
    </form>
  )
}

const Modal = (props: ModalProps) => {
  const {
    className,
    title,
    titleId,
    iconTitle,
    isVisibleTitle = true,
    modalId,
    isVisible = false,
    children,
  } = props

  const isSearchModal = className?.includes('modal--search')

  const closeButton = (
    <button
      className="button modal__close"
      type="button"
      title="Закрыть модальное окно"
      aria-label="Закрыть модальное окно"
      data-js-modal-btn-close=""
    >
      &times;
    </button>
  )

  return (
    <dialog
      className={clsx('modal', isVisible && 'is-active', className)}
      id={modalId}
      aria-labelledby={titleId}
      data-js-modal=""
    >
      <div className={clsx('modal__container', isSearchModal && 'container')}>
        <header className="modal__header">
          <h2
            id={titleId}
            className={clsx(
              'modal__title h2',
              !isVisibleTitle && 'visually-hidden'
            )}
          >
            {iconTitle}
            <span>{title}</span>
          </h2>
          {!isSearchModal && closeButton}
        </header>

        <div className="modal__body">{children}</div>

        {isSearchModal && closeButton}
      </div>
    </dialog>
  )
}

Modal.Form = Form
Modal.Footer = Footer

export default Modal
