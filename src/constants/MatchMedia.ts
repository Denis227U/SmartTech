import pxToRem from '@/utils/pxToRem'

type TMatchMedia = Record<'mobile' | 'tablet', MediaQueryList>

const MatchMedia: TMatchMedia = {
  mobile: window.matchMedia(`(width <= ${pxToRem(767)}rem)`),
  tablet: window.matchMedia(`(width <= ${pxToRem(1023)}rem)`),
}

export default MatchMedia
