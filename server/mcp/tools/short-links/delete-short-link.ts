import { z } from 'zod'

export default defineMcpTool({
  description: 'Archive a short link in the SQLite store',
  annotations: {
    readOnlyHint: false,
    destructiveHint: true,
    idempotentHint: true,
    openWorldHint: false,
  },
  inputSchema: {
    code: z.string().min(3).describe('Short code to archive'),
  },
  handler: async ({ code }) => {
    return JSON.stringify(deleteShortLink(code), null, 2)
  },
})