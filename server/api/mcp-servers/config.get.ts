export default defineEventHandler(() => {
  return {
    config: JSON.parse(getCurrentCursorMcpConfigText()) as { mcpServers: Record<string, { url: string }> },
  }
})