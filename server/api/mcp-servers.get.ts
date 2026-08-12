export default defineEventHandler((event) => {
  const { user } = requireAuthenticatedMcpUser(event)

  return listMcpServers(user.id)
})