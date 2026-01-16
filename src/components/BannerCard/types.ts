export interface IBanner {
  text: string
  imageSrc: string
}

export interface BannerCardProps extends IBanner {
  className?: string
}
