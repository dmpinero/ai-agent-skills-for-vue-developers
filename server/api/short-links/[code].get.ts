export default defineEventHandler((event) => {
  const { user } = requireAuthenticatedUser(event)
  const code = getRouterParam(event, 'code')

  if (!code) {
    throw createError({ statusCode: 400, statusMessage: 'Missing code.' })
  }

  const link = getShortLinkByCode(code, user.id)

  if (!link) {
    throw createError({ statusCode: 404, statusMessage: 'Short link not found.' })
  }

  return link
})
