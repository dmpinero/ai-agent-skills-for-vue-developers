export interface McpServer {
  id: string
  name: string
  url: string
  description: string | null
  createdAt: string
  updatedAt: string
  ownerId: string
  ownerName: string
  ownerEmail: string
}

export interface McpServerFormState {
  name?: string
  url: string
  description?: string
}