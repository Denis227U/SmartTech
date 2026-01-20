import './Tabs.scss'
import clsx from 'clsx'
import type { ButtonHTMLAttributes, HTMLAttributes } from 'react'
import type {
  TabsContentProps,
  TabsHeaderProps,
  TabsProps,
  TabsTriggerProps,
} from './types'

const Trigger = (props: TabsTriggerProps) => {
  const { children, isActive, tabId } = props

  const extraAttrs = {} as ButtonHTMLAttributes<HTMLButtonElement>

  if (isActive) {
    extraAttrs['aria-selected'] = true
  } else {
    extraAttrs['aria-selected'] = false
    extraAttrs['tabIndex'] = -1
  }

  return (
    <li className="tabs__item">
      <button
        className={clsx('tabs__button', isActive && 'is-active')}
        id={`tab-${tabId}`}
        type="button"
        role="tab"
        aria-controls={`tabpanel-${tabId}`}
        data-js-tabs-button=""
        {...extraAttrs}
      >
        {children}
      </button>
    </li>
  )
}

const Header = (props: TabsHeaderProps) => {
  const { children } = props

  return (
    <ul className="tabs__list" role="tablist">
      {children}
    </ul>
  )
}

const Content = (props: TabsContentProps) => {
  const { children, isActive, tabId } = props

  const extraAttrs = {} as HTMLAttributes<HTMLDivElement>

  if (isActive) {
    extraAttrs['tabIndex'] = 0
  } else {
    extraAttrs['tabIndex'] = -1
  }

  return (
    <div
      className={clsx('tabs__content', isActive && 'is-active')}
      id={`tabpanel-${tabId}`}
      aria-labelledby={`tab-${tabId}`}
      role="tabpanel"
      data-js-tabs-content=""
      {...extraAttrs}
    >
      {children}
    </div>
  )
}

const Tabs = (props: TabsProps) => {
  const { className, children } = props

  return (
    <div className={clsx('tabs', className)} data-js-tabs="">
      {children}
    </div>
  )
}

Tabs.Trigger = Trigger
Tabs.Header = Header
Tabs.Content = Content

export default Tabs
