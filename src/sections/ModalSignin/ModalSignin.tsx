import Modal from '@/components/Modal'
import Field from '@/components/Field'
import Checkbox from '@/components/Checkbox'
import Button from '@/components/Button'
import Icon from '@/components/Icon'

export default () => {
  return (
    <Modal
      className="modal--signin"
      title="Вход"
      titleId="modal-signin-title"
      modalId="modal-signin"
    >
      <Modal.Form action="/">
        <Field
          id="signinEmailOrPhone"
          label="Эл. почта или телефон"
          placeholder="example@mail.ru"
        />

        <div className="modal__password-wrapper">
          <Field
            id="signinPassword"
            type="password"
            label="Пароль"
            placeholder="******"
            prefix={<Icon name="lock" />}
            suffix={
              <Button data-js-field-button-reveal="">
                <Icon name="eye-off" />
              </Button>
            }
            extraAttrs={{
              'data-js-field-input-reveal': '',
            }}
          />
          <a href="/" className="modal__link modal__link--to-left">
            Забыли пароль?
          </a>
        </div>

        <Checkbox text="Запомнить меня" name="signin-checkbox" checked />

        <Modal.Footer>
          <Button
            className="button--main-dark"
            type="submit"
            aria-label="Войти в свой аккаунт"
          >
            Войти
          </Button>
          <Button
            className="modal__link"
            type="button"
            aria-label="Зарегистрироваться, если нет аккаунта"
            aria-haspopup="dialog"
            data-js-modal-btn-toggle-to="modal-signup"
          >
            Зарегистрироваться
          </Button>
        </Modal.Footer>
      </Modal.Form>
    </Modal>
  )
}
