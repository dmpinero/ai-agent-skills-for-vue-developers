export default defineEventHandler((event) => {
  const code = getRouterParam(event, 'code')

  if (!code) {
    throw createError({ statusCode: 404, statusMessage: 'Short link not found.' })
  }

  const link = resolveShortLink(code)

  if (!link) {
    throw createError({ statusCode: 404, statusMessage: 'Short link not found.' })
  }

  recordShortLinkHit(code)
  return sendRedirect(event, link.originalUrl, 302)
})