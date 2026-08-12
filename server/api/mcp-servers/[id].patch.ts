import { z } from 'zod'

const updateMcpServerSchema = z.object({
  name: z.string().trim().min(2).max(120).optional(),
  url: z.string().url().optional(),
  description: z.string().trim().max(240).nullable().optional(),
})

export default defineEventHandler(async (event) => {
  const { user } = requireAuthenticatedMcpUser(event)
  const id = getRouterParam(event, 'id')

  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Missing MCP server id.' })
  }

  const payload = updateMcpServerSchema.parse(await readBody(event))

  return updateMcpServer(id, user.id, payload)
})