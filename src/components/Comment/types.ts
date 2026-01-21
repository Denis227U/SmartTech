interface ICommentAuthor {
  name: string
  imageSrc: string | null
}

export interface IComment {
  id: string
  productId: string
  rating: number
  author: ICommentAuthor
  title: string
  text: string
  date: string
}

export interface CommentProps extends Omit<IComment, 'id' | 'productId'> {
  className?: string
}
