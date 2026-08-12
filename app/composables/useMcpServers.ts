import { computed, ref, watch } from 'vue'
import type { McpServer, McpServerFormState } from '~/types/mcp-server'

export function useMcpServers() {
  const apiKey = useCookie<string | null>('shortlinks-api-key', {
    sameSite: 'lax',
  })

  const servers = ref<McpServer[]>([])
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

  async function refreshServers() {
    if (!isAuthenticated.value) {
      servers.value = []
      error.value = null
      return
    }

    isLoading.value = true
    error.value = null

    try {
      servers.value = await $fetch<McpServer[]>('/api/mcp-servers', {
        headers: headers.value,
      })
    } catch (input) {
      error.value = normalizeError(input)
      servers.value = []

      if (input instanceof Error && 'statusCode' in input && (input as { statusCode?: number }).statusCode === 401) {
        apiKey.value = null
      }
    } finally {
      isLoading.value = false
    }
  }

  async function createMcpServer(payload: McpServerFormState) {
    const server = await $fetch<McpServer>('/api/mcp-servers', {
      method: 'POST',
      body: payload,
      headers: headers.value,
    })

    await refreshServers()
    return server
  }

  async function updateMcpServer(id: string, payload: Partial<McpServerFormState>) {
    const server = await $fetch<McpServer>(`/api/mcp-servers/${id}`, {
      method: 'PATCH',
      body: payload,
      headers: headers.value,
    })

    await refreshServers()
    return server
  }

  async function deleteMcpServer(id: string) {
    const server = await $fetch<McpServer>(`/api/mcp-servers/${id}`, {
      method: 'DELETE',
      headers: headers.value,
    })

    await refreshServers()
    return server
  }

  async function exportMcpServer(id: string) {
    const response = await $fetch<{ config: { mcpServers: Record<string, { url: string }> } }>(`/api/mcp-servers/${id}/export`, {
      method: 'POST',
      headers: headers.value,
    })

    return response.config
  }

  async function getMcpServerConfigText(id: string) {
    const response = await $fetch<{ config: { mcpServers: Record<string, { url: string }> } }>(`/api/mcp-servers/${id}/config`, {
      headers: headers.value,
    })

    return `${JSON.stringify(response.config, null, 2)}\n`
  }

  async function getCurrentMcpConfigText() {
    const response = await $fetch<{ config: { mcpServers: Record<string, { url: string }> } }>('/api/mcp-servers/config', {
      headers: headers.value,
    })

    return `${JSON.stringify(response.config, null, 2)}\n`
  }

  watch(apiKey, () => {
    void refreshServers()
  }, { immediate: true })

  return {
    apiKey,
    servers,
    isLoading,
    isAuthenticated,
    error,
    refreshServers,
    createMcpServer,
    updateMcpServer,
    deleteMcpServer,
    exportMcpServer,
    getMcpServerConfigText,
    getCurrentMcpConfigText,
  }
}