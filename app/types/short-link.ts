export interface ShortLink {
  id: string
  code: string
  title: string | null
  originalUrl: string
  description: string | null
  clickCount: number
  lastClickedAt: string | null
  createdAt: string
  updatedAt: string
  deletedAt: string | null
  ownerId: string
  ownerName: string
  ownerEmail: string
}

export interface ShortLinkFormState {
  code?: string
  title?: string
  originalUrl: string
  description?: string
}