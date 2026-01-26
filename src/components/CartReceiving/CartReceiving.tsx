import FieldRadio from '@/components/FieldRadio'
import Field from '@/components/Field'
import CartSection from '../CartSection'
import Select from '../Select'
import Map from '../Map'
import './CartReceiving.scss'
import type { IMapPoints } from '../Map/types'
import type { CartOrderProps } from './types'

import deliveryInfo from '@/assets/data/cart-delivery-info.json'
import pickupPoints from '@/assets/data/cart-pickup-points.json'

const RECEIVING_METHODS = [
  {
    label: 'Доставка',
    value: 'delivery',
  },
  {
    label: 'Самовывоз',
    value: 'pickup',
  },
]

export default (props: CartOrderProps) => {
  const { titleId, stepId, title, nextStep, isActive, extraAttrs } = props

  return (
    <CartSection
      title={title}
      titleId={titleId}
      stepId={stepId}
      nextStep={nextStep}
      isActive={isActive}
      extraAttrs={extraAttrs}
    >
      <div className="cart-receiving">
        <header className="cart-receiving__header">
          <Select
            label="Ваш город"
            labelId="cart-receiving-city"
            selectId="cartReceivingCity"
            options={deliveryInfo.city}
            isLabelVisible
          />

          <fieldset className="cart-receiving__receiving-fieldset">
            <legend className="cart-receiving__receiving-fieldset-legend">
              Выберите способ получения
            </legend>

            {RECEIVING_METHODS.map(({ label, value }, index) => (
              <FieldRadio
                key={label}
                id={`cartReceiving-${index + 1}`}
                className="cart-receiving__radio field-radio--outline"
                label={label}
                name="cart-receiving"
                value={value}
                checked={index === 0 ? true : false}
                aria-controls={`cart-receiving-${value}`}
                extraAttrs={{
                  'data-js-cart-receiving-radio': `${value}`,
                }}
              />
            ))}
          </fieldset>
        </header>

        <div className="cart-receiving__body">
          <div
            className="cart-receiving__content cart-receiving__content--delivery is-active"
            id={`cart-receiving-${RECEIVING_METHODS[0].value}`}
            aria-hidden="false"
            data-js-cart-receiving-content={`${RECEIVING_METHODS[0].value}`}
          >
            <Select
              label="Дата"
              labelId="cart-receiving-date"
              selectId="cartReceivingDate"
              options={deliveryInfo.date}
              isLabelVisible
            />

            <Field
              id="cartReceivingAddress"
              label="Улица, дом/корпус"
              placeholder="Набережная Кутузова, 2"
            />

            <Select
              label="Время"
              labelId="cart-receiving-time"
              selectId="cartReceivingTime"
              options={deliveryInfo.time}
              isLabelVisible
            />

            <Field
              id="cartReceivingApartment"
              label="Квартира"
              placeholder="77"
            />

            <Field
              className="cart-receiving__field-textarea"
              id="cartReceivingComment"
              type="textarea"
              label="Комментарий курьеру"
              placeholder="Вход со двора, домофон не работает"
            />
          </div>

          <div
            className="cart-receiving__content cart-receiving__content--pickup"
            id={`cart-receiving-${RECEIVING_METHODS[1].value}`}
            aria-hidden="true"
            data-js-cart-receiving-content={`${RECEIVING_METHODS[1].value}`}
          >
            <div
              className="cart-receiving__pickup-fieldset-wrapper custom-scrollbar"
              data-js-cart-pickup-container=""
            >
              <fieldset className="cart-receiving__pickup-fieldset">
                <legend className="visually-hidden">Выберите ПВЗ</legend>

                <span className="cart-receiving__pickup-description">
                  Товар доступен в {pickupPoints.length} магазинах
                </span>

                {(pickupPoints as IMapPoints[]).map(
                  ({ address, timetable, id }, index) => (
                    <FieldRadio
                      key={id}
                      id={`cartShops-${index + 1}-`}
                      className=""
                      label={address}
                      description={timetable}
                      name="cart-shops"
                      value={id}
                      checked={index === 0 ? true : false}
                      extraAttrs={{
                        'data-js-cart-pickup-radio': '',
                      }}
                    />
                  )
                )}
              </fieldset>
            </div>
            <Map
              className="cart-receiving__pickup-map"
              view={{
                latlng: [59.931806, 30.337278],
                zoom: 13,
              }}
              points={pickupPoints as IMapPoints[]}
              ariaLabel="Интерактивная карта с ПВЗ поблизости"
            />
          </div>
        </div>
      </div>
    </CartSection>
  )
}
