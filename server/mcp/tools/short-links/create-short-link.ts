import { z } from 'zod'

export default defineMcpTool({
  description: 'Create a new short link in the SQLite store',
  annotations: {
    readOnlyHint: false,
    idempotentHint: false,
    openWorldHint: false,
  },
  inputSchema: {
    code: z.string().min(3).max(32).optional().describe('Optional custom code'),
    title: z.string().optional().describe('Optional title'),
    originalUrl: z.string().url().describe('Destination URL'),
    description: z.string().optional().describe('Optional description'),
  },
  handler: async (input) => {
    const link = createShortLink({
      code: input.code,
      title: input.title,
      originalUrl: input.originalUrl,
      description: input.description,
    })

    return JSON.stringify(link, null, 2)
  },
})