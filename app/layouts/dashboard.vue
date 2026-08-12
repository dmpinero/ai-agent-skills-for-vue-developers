<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const items = computed<NavigationMenuItem[]>(() => [{
  label: 'Dashboard',
  icon: 'i-lucide-link',
  to: '/',
}])
</script>

<template>
  <UDashboardGroup storage="local" storage-key="shortlinks-dashboard">
    <UDashboardSidebar collapsible resizable>
      <template #header="{ collapsed }">
        <div class="flex items-center gap-3 px-2 py-1.5">
          <div class="grid size-10 place-items-center rounded-2xl bg-primary/10 text-primary">
            <UIcon name="i-lucide-link" class="size-5" />
          </div>
          <div v-if="!collapsed" class="space-y-0.5">
            <p class="text-sm font-semibold text-highlighted">Short Links</p>
            <p class="text-xs text-muted">SQLite + API + MCP</p>
          </div>
        </div>
      </template>

      <template #default="{ collapsed }">
        <UNavigationMenu :items="items" :collapsed="collapsed" orientation="vertical" />
      </template>

      <template #footer="{ collapsed }">
        <div class="px-2 pb-1">
          <UBadge color="neutral" variant="subtle" :label="collapsed ? 'DB' : 'SQLite powered'" />
        </div>
      </template>
    </UDashboardSidebar>

    <slot />
  </UDashboardGroup>
</template>