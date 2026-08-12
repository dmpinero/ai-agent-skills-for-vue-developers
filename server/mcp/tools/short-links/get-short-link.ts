import { z } from 'zod'

export default defineMcpTool({
  description: 'Get a short link by code',
  annotations: {
    readOnlyHint: true,
    idempotentHint: true,
    openWorldHint: false,
  },
  inputSchema: {
    code: z.string().min(3).describe('Short code to inspect'),
  },
  handler: async ({ code }) => {
    const link = getShortLinkByCode(code)

    if (!link) {
      throw createError({ statusCode: 404, statusMessage: 'Short link not found.' })
    }

    return JSON.stringify(link, null, 2)
  },
})