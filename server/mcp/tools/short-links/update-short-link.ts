import { z } from 'zod'

export default defineMcpTool({
  description: 'Update a short link in the SQLite store',
  annotations: {
    readOnlyHint: false,
    idempotentHint: true,
    openWorldHint: false,
  },
  inputSchema: {
    code: z.string().min(3).describe('Existing short code'),
    nextCode: z.string().min(3).max(32).optional().describe('Optional replacement code'),
    title: z.string().nullable().optional().describe('Optional title'),
    originalUrl: z.string().url().optional().describe('Optional destination URL'),
    description: z.string().nullable().optional().describe('Optional description'),
    deletedAt: z.string().datetime().nullable().optional().describe('Optional archived timestamp'),
  },
  handler: async (input) => {
    const link = updateShortLink(input.code, {
      code: input.nextCode,
      title: input.title,
      originalUrl: input.originalUrl,
      description: input.description,
      deletedAt: input.deletedAt,
    })

    return JSON.stringify(link, null, 2)
  },
})