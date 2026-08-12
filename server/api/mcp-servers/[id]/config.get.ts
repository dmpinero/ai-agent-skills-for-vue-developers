export default defineEventHandler(async (event) => {
  const { user } = requireAuthenticatedMcpUser(event)
  const id = getRouterParam(event, 'id')

  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Missing MCP server id.' })
  }

  return {
    config: JSON.parse(getMcpServerCursorConfigText(id, user.id)) as { mcpServers: Record<string, { url: string }> },
  }
})