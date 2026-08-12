import { z } from 'zod'

const updateShortLinkSchema = z.object({
  code: z.string().min(3).max(32).optional(),
  title: z.string().trim().min(1).max(120).nullable().optional(),
  originalUrl: z.string().url().optional(),
  description: z.string().trim().max(240).nullable().optional(),
  deletedAt: z.string().datetime().nullable().optional(),
})

export default defineEventHandler(async (event) => {
  const { user } = requireAuthenticatedUser(event)
  const code = getRouterParam(event, 'code')

  if (!code) {
    throw createError({ statusCode: 400, statusMessage: 'Missing code.' })
  }

  const payload = updateShortLinkSchema.parse(await readBody(event))
  return updateShortLink(code, payload, user.id)
})
