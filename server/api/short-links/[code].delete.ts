export default defineEventHandler((event) => {
  const { user } = requireAuthenticatedUser(event)
  const code = getRouterParam(event, 'code')

  if (!code) {
    throw createError({ statusCode: 400, statusMessage: 'Missing code.' })
  }

  return deleteShortLink(code, user.id)
})
