import Modal from '@/components/Modal'
import Field from '@/components/Field'
import Button from '@/components/Button'
import Icon from '@/components/Icon'

export default () => {
  return (
    <Modal
      className="modal--signup"
      title="Регистрация"
      titleId="modal-signup-title"
      modalId="modal-signup"
    >
      <Modal.Form action="/">
        <Field id="signupName" label="Имя" placeholder="Иван" />

        <Field
          id="signupEmail"
          label="Эл. почта"
          placeholder="example@mail.ru"
        />

        <Field
          id="signupPhone"
          label="Номер телефона"
          placeholder="+7 (999) 999-99-99"
        />

        <Field
          id="signupPassword"
          type="password"
          label="Придумайте пароль"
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

        <span className="modal__text">
          Регистрируясь, вы соглашаетесь с{' '}
          <a href="/" className="modal__link">
            пользовательским соглашением
          </a>
        </span>

        <Modal.Footer>
          <Button className="button--main-dark" type="submit">
            Зарегистрироваться
          </Button>
          <Button
            className="modal__link"
            type="button"
            aria-label="Войти в свой аккаунт"
            aria-haspopup="dialog"
            data-js-modal-btn-toggle-to="modal-signin"
          >
            Я уже зарегистрирован
          </Button>
        </Modal.Footer>
      </Modal.Form>
    </Modal>
  )
}
