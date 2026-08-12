import { z } from 'zod'

const createMcpServerSchema = z.object({
  name: z.string().trim().min(2).max(120),
  url: z.string().url(),
  description: z.string().trim().max(240).optional(),
})

export default defineEventHandler(async (event) => {
  const { user } = requireAuthenticatedMcpUser(event)
  const payload = createMcpServerSchema.parse(await readBody(event))

  return createMcpServer(payload, user.id)
})