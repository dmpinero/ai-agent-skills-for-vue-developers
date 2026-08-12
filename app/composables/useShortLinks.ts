import { computed, ref, watch } from 'vue'
import type { ShortLink, ShortLinkFormState } from '~/types/short-link'

export function useShortLinks() {
  const apiKey = useCookie<string | null>('shortlinks-api-key', {
    sameSite: 'lax',
  })
  const includeArchived = ref(false)

  const links = ref<ShortLink[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => Boolean(apiKey.value?.trim()))
  const headers = computed(() => apiKey.value?.trim() ? { 'x-api-key': apiKey.value.trim() } : undefined)

  function normalizeError(input: unknown) {
    if (input instanceof Error) {
      return input.message
    }

    return 'Something went wrong.'
  }

  function buildHeaders(nextKey?: string) {
    const key = nextKey?.trim() || apiKey.value?.trim()

    return key ? { 'x-api-key': key } : undefined
  }

  async function refreshLinks() {
    if (!isAuthenticated.value) {
      links.value = []
      error.value = null
      return
    }

    isLoading.value = true
    error.value = null

    try {
      links.value = await $fetch<ShortLink[]>('/api/short-links', {
        query: includeArchived.value ? { archived: '1' } : undefined,
        headers: headers.value,
      })
    } catch (input) {
      error.value = normalizeError(input)
      links.value = []

      if (input instanceof Error && 'statusCode' in input && (input as { statusCode?: number }).statusCode === 401) {
        apiKey.value = null
      }
    } finally {
      isLoading.value = false
    }
  }

  async function authenticate(nextKey: string) {
    const normalizedKey = nextKey.trim()

    if (!normalizedKey) {
      throw new Error('API key is required.')
    }

    await $fetch('/api/auth/validate', {
      headers: buildHeaders(normalizedKey),
    })

    apiKey.value = normalizedKey
    await refreshLinks()
  }

  function signOut() {
    apiKey.value = null
    links.value = []
    error.value = null
  }

  async function createShortLink(payload: ShortLinkFormState) {
    const link = await $fetch<ShortLink>('/api/short-links', {
      method: 'POST',
      body: payload,
      headers: headers.value,
    })

    await refreshLinks()
    return link
  }

  async function updateShortLink(code: string, payload: Partial<ShortLinkFormState> & { deletedAt?: string | null }) {
    const link = await $fetch<ShortLink>(`/api/short-links/${code}`, {
      method: 'PATCH',
      body: payload,
      headers: headers.value,
    })

    await refreshLinks()
    return link
  }

  async function deleteShortLink(code: string) {
    const link = await $fetch<ShortLink>(`/api/short-links/${code}`, {
      method: 'DELETE',
      headers: headers.value,
    })

    await refreshLinks()
    return link
  }

  watch(apiKey, () => {
    void refreshLinks()
  }, { immediate: true })

  watch(includeArchived, () => {
    void refreshLinks()
  })

  return {
    apiKey,
    includeArchived,
    links,
    isLoading,
    isAuthenticated,
    error,
    authenticate,
    refreshLinks,
    signOut,
    createShortLink,
    updateShortLink,
    deleteShortLink,
  }
}