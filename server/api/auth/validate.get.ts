export default defineEventHandler((event) => {
  const { user } = requireAuthenticatedUser(event)

  return {
    user,
  }
})