import { IBanner } from '@/components/BannerCard/types'

export interface BannersRowProps {
  className?: string
  titleId: string
  title: string
  items: IBanner[]
}
