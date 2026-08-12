import { z } from 'zod'

const createShortLinkSchema = z.object({
  code: z.string().min(3).max(32).optional(),
  title: z.string().trim().min(1).max(120).optional(),
  originalUrl: z.string().url(),
  description: z.string().trim().max(240).optional(),
})

export default defineEventHandler(async (event) => {
  const { user } = requireAuthenticatedUser(event)
  const payload = createShortLinkSchema.parse(await readBody(event))

  return createShortLink(payload, user.id)
})
