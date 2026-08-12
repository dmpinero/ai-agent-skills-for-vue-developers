export default defineEventHandler(async (event) => {
  const { user } = requireAuthenticatedMcpUser(event)
  const id = getRouterParam(event, 'id')

  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Missing MCP server id.' })
  }

  const config = exportMcpServerToCursorConfig(id, user.id)

  return {
    config,
  }
})