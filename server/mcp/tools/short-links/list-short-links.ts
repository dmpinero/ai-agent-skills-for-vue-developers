export default defineMcpTool({
  description: 'List the active short links from the SQLite store',
  annotations: {
    readOnlyHint: true,
    idempotentHint: true,
    openWorldHint: false,
  },
  handler: async () => {
    return JSON.stringify(listShortLinks(), null, 2)
  },
})