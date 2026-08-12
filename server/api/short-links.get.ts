export default defineEventHandler((event) => {
  const { user } = requireAuthenticatedUser(event)
  const includeArchived = getQuery(event).archived === '1'
  return listShortLinks(user.id, includeArchived)
})
