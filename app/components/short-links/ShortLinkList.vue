<script setup lang="ts">
import type { ShortLink } from '~/types/short-link'

defineProps<{
  links: ShortLink[]
  pending: boolean
  baseUrl: string
  showArchived: boolean
  viewMode: 'cards' | 'list'
}>()

const emit = defineEmits<{
  copy: [link: ShortLink]
  archive: [link: ShortLink]
  restore: [link: ShortLink]
  edit: [link: ShortLink]
  'toggle-view-mode': []
}>()

function formatDate(value: string | null) {
  if (!value) {
    return 'Never'
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

</script>

<template>
  <UCard>
    <template #header>
      <div class="flex items-center justify-between gap-4">
        <div>
          <h2 class="text-base font-semibold text-highlighted">Enlaces</h2>
          <p class="text-sm text-muted">Gestiona los enlaces guardados en SQLite.</p>
        </div>
        <div class="flex items-center gap-2">
          <UBadge color="neutral" variant="subtle">{{ links.length }} {{ showArchived ? 'archivados' : 'activos' }}</UBadge>
          <UButton
            color="neutral"
            variant="ghost"
            size="sm"
            square
            :icon="viewMode === 'cards' ? 'i-lucide-layout-grid' : 'i-lucide-list'
            "
            :aria-label="viewMode === 'cards' ? 'Cambiar a vista de lista' : 'Cambiar a vista de cards'"
            :title="viewMode === 'cards' ? 'Cambiar a vista de lista' : 'Cambiar a vista de cards'"
            @click="emit('toggle-view-mode')"
          />
        </div>
      </div>
    </template>

    <div v-if="pending" :class="viewMode === 'cards' ? 'grid gap-4 md:grid-cols-2 xl:grid-cols-3' : 'grid gap-4'">
      <USkeleton v-for="index in 3" :key="index" class="h-48 rounded-xl" />
    </div>

    <UEmpty
      v-else-if="links.length === 0"
      icon="i-lucide-link"
      :title="showArchived ? 'Todavía no hay archivados' : 'Todavía no hay enlaces'"
      :description="showArchived ? 'Los enlaces archivados aparecerán aquí.' : 'Crea el primer enlace desde el formulario de arriba.'"
    />

    <div v-else :class="viewMode === 'cards' ? 'grid gap-4 xl:grid-cols-2' : 'grid gap-4'">
      <UCard
        v-for="link in links"
        :key="link.id"
        :ui="{ body: 'space-y-4' }"
        :class="viewMode === 'cards' ? 'border border-default/70' : 'border border-default/70 w-full'
        "
      >
        <template #header>
          <div :class="viewMode === 'cards' ? 'flex flex-wrap items-start justify-between gap-3' : 'flex items-start justify-between gap-3'">
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <UBadge color="primary" variant="soft">{{ baseUrl }}/{{ link.code }}</UBadge>
                <UBadge color="neutral" variant="subtle">{{ link.clickCount }} clicks</UBadge>
              </div>
              <h3 class="text-lg font-semibold text-highlighted">{{ link.title || link.code }}</h3>
              <p class="max-w-xl break-all text-sm text-muted">{{ link.originalUrl }}</p>
            </div>

            <div :class="viewMode === 'cards' ? 'flex items-center gap-2' : 'flex items-center gap-2 flex-wrap justify-end'">
              <UButton
                color="neutral"
                variant="ghost"
                icon="i-lucide-copy"
                label="Copiar"
                @click="emit('copy', link)"
              />
              <UButton
                color="neutral"
                variant="ghost"
                icon="i-lucide-pencil"
                label="Editar"
                @click="emit('edit', link)"
              />
              <UButton
                v-if="link.deletedAt"
                color="success"
                variant="ghost"
                icon="i-lucide-undo-2"
                label="Restaurar"
                @click="emit('restore', link)"
              />
              <UButton
                v-else
                color="error"
                variant="ghost"
                icon="i-lucide-archive"
                label="Archivar"
                @click="emit('archive', link)"
              />
            </div>
          </div>
        </template>

        <div :class="viewMode === 'cards' ? 'grid gap-3 sm:grid-cols-2' : 'grid gap-3 md:grid-cols-3 xl:grid-cols-4'">
          <div>
            <p class="text-xs uppercase tracking-wide text-muted">Descripción</p>
            <p class="text-sm text-default">{{ link.description || 'Sin descripción.' }}</p>
          </div>
          <div>
            <p class="text-xs uppercase tracking-wide text-muted">Actualizado</p>
            <p class="text-sm text-default">{{ formatDate(link.updatedAt) }}</p>
          </div>
        </div>

        <template #footer>
          <div :class="viewMode === 'cards' ? 'flex items-center justify-between gap-3 text-sm text-muted' : 'flex items-center justify-between gap-3 text-sm text-muted flex-wrap'">
            <span>Autor: {{ link.ownerName }}</span>
            <span>Último clic: {{ formatDate(link.lastClickedAt) }}</span>
          </div>
        </template>
      </UCard>
    </div>
  </UCard>
</template>