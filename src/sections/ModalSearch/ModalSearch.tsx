import Modal from '@/components/Modal'
import clsx from 'clsx'
import Field from '@/components/Field'
import Button from '@/components/Button'
import Icon from '@/components/Icon'

export default () => {
  const isTouched = false

  return (
    <Modal
      className="modal--search"
      title="Поиск"
      titleId="modal-search-title"
      isVisibleTitle={false}
      modalId="modal-search"
    >
      <Modal.Form action="/">
        <Field
          id="searchQuery"
          label="Введите запрос"
          placeholder="Гироскутер Smart Balance"
          isVisibleLabel={false}
          extraAttrs={{
            'data-js-modal-search-input': '',
          }}
        />

        <Button
          className={clsx(isTouched && 'is-active')}
          type="submit"
          title="Поиск товара"
          aria-label="Поиск товара"
          data-js-modal-search-button=""
        >
          <Icon name="search" />
        </Button>
      </Modal.Form>
    </Modal>
  )
}
