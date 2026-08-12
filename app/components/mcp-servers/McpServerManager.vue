<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useToast } from '#imports'
import { useMcpServers } from '~/composables/useMcpServers'
import type { McpServer, McpServerFormState } from '~/types/mcp-server'

const emit = defineEmits<{
  focusUnlock: []
}>()

const toast = useToast()
const {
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
} = useMcpServers()

const formPending = ref(false)
const editOpen = ref(false)
const editPending = ref(false)
const configOpen = ref(false)
const configPending = ref(false)
const configText = ref('')
const selectedServer = ref<McpServer | null>(null)
const viewMode = ref<'cards' | 'list'>('cards')

const createState = reactive<McpServerFormState>({
  name: '',
  url: '',
  description: undefined,
})

const editState = reactive<McpServerFormState>({
  name: '',
  url: '',
  description: undefined,
})

function focusUnlock() {
  const input = document.getElementById('shortlinks-api-key') as HTMLInputElement | null
  input?.focus()
  input?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

function openConfigPreview() {
  configPending.value = true

  void getCurrentMcpConfigText()
    .then((text) => {
      configText.value = text
      configOpen.value = true
    })
    .catch((input) => {
      toast.add({
        title: 'No se pudo cargar la config',
        description: input instanceof Error ? input.message : 'No se pudo leer .cursor/mcp.json.',
        color: 'error',
        icon: 'i-lucide-circle-alert',
      })
    })
    .finally(() => {
      configPending.value = false
    })
}

defineExpose({ focusUnlock, openConfigPreview })

const stats = computed(() => ({
  totalServers: servers.value.length,
  newest: servers.value[0] ?? null,
  host: servers.value[0] ? new URL(servers.value[0].url).host : '—',
}))

const createActionLabel = computed(() => formPending.value ? 'Creando...' : 'Crear servidor')

watch(selectedServer, (server) => {
  editState.name = server?.name ?? ''
  editState.url = server?.url ?? ''
  editState.description = server?.description ?? undefined
}, { immediate: true })

async function onCreate() {
  formPending.value = true

  try {
    const created = await createMcpServer({
      name: createState.name,
      url: createState.url,
      description: createState.description,
    })
    toast.add({
      title: 'Servidor MCP creado',
      description: `${created.name} ahora apunta a ${created.url}`,
      color: 'success',
      icon: 'i-lucide-check-circle',
    })

    createState.name = ''
    createState.url = ''
    createState.description = undefined
  } catch (input) {
    toast.add({
      title: 'No se pudo crear',
      description: input instanceof Error ? input.message : 'No se pudo crear el MCP Server.',
      color: 'error',
      icon: 'i-lucide-circle-alert',
    })
  } finally {
    formPending.value = false
  }
}

function onCancelCreate() {
  createState.name = ''
  createState.url = ''
  createState.description = undefined
}

async function onCopy(server: McpServer) {
  await navigator.clipboard.writeText(server.url)
  toast.add({
    title: 'URL copiada',
    description: `${server.url} se copió al portapapeles.`,
    color: 'primary',
    icon: 'i-lucide-copy',
  })
}

async function onCopyConfig(server: McpServer) {
  configPending.value = true
  selectedServer.value = server

  try {
    configText.value = await getMcpServerConfigText(server.id)
    await navigator.clipboard.writeText(configText.value)
    configOpen.value = true
    toast.add({
      title: 'Configuración copiada',
      description: `${server.name} ya tiene su snippet listo para Cursor.`,
      color: 'success',
      icon: 'i-lucide-copy',
    })
  } catch (input) {
    toast.add({
      title: 'No se pudo copiar',
      description: input instanceof Error ? input.message : 'No se pudo leer la configuración.',
      color: 'error',
      icon: 'i-lucide-circle-alert',
    })
  } finally {
    configPending.value = false
  }
}

async function onExport(server: McpServer) {
  try {
    await exportMcpServer(server.id)
    toast.add({
      title: 'Exportado a .cursor/mcp.json',
      description: `${server.name} quedó escrito en el config de Cursor.`,
      color: 'success',
      icon: 'i-lucide-copy',
    })
  } catch (input) {
    toast.add({
      title: 'No se pudo exportar',
      description: input instanceof Error ? input.message : 'No se pudo escribir el archivo de Cursor.',
      color: 'error',
      icon: 'i-lucide-circle-alert',
    })
  }
}

async function onDelete(server: McpServer) {
  try {
    await deleteMcpServer(server.id)
    toast.add({
      title: 'Servidor MCP eliminado',
      description: `${server.name} se quitó del panel y del config de Cursor.`,
      color: 'success',
      icon: 'i-lucide-trash-2',
    })
  } catch (input) {
    toast.add({
      title: 'No se pudo eliminar',
      description: input instanceof Error ? input.message : 'No se pudo borrar el MCP Server.',
      color: 'error',
      icon: 'i-lucide-circle-alert',
    })
  }
}

async function copyConfigFromModal() {
  if (!configText.value) {
    return
  }

  await navigator.clipboard.writeText(configText.value)
  toast.add({
    title: 'Config copiada',
    description: 'El snippet de Cursor se copió al portapapeles.',
    color: 'success',
    icon: 'i-lucide-copy',
  })
}

function onEdit(server: McpServer) {
  selectedServer.value = server
  editOpen.value = true
}

async function onSaveEdit() {
  if (!selectedServer.value) {
    return
  }

  editPending.value = true

  try {
    const updated = await updateMcpServer(selectedServer.value.id, {
      name: editState.name,
      url: editState.url,
      description: editState.description,
    })

    toast.add({
      title: 'Servidor MCP actualizado',
      description: `${updated.name} ahora apunta a ${updated.url}`,
      color: 'success',
      icon: 'i-lucide-check-circle',
    })

    editOpen.value = false
    selectedServer.value = null
  } catch (input) {
    toast.add({
      title: 'No se pudo actualizar',
      description: input instanceof Error ? input.message : 'No se pudo guardar el MCP Server.',
      color: 'error',
      icon: 'i-lucide-circle-alert',
    })
  } finally {
    editPending.value = false
  }
}

async function onRefresh() {
  await refreshServers()
}
</script>

<template>
  <div class="space-y-6">
    <UCard v-if="!isAuthenticated" class="border border-white/8 bg-white/[0.03] text-white shadow-[0_18px_50px_rgba(0,0,0,0.2)]">
      <template #header>
        <div class="space-y-1">
          <h2 class="text-lg font-semibold text-white">MCP Servers bloqueados</h2>
          <p class="text-sm text-slate-300">Usa la misma API key del panel superior para crear, listar y editar servidores MCP.</p>
        </div>
      </template>

      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-sm text-slate-400">La configuración se guarda en SQLite y se comparte con la API local.</p>
        <UButton color="primary" variant="soft" icon="i-lucide-arrow-right" label="Ir al desbloqueo" @click="emit('focusUnlock')" />
      </div>
    </UCard>

    <div v-else class="space-y-6">
      <UCard :ui="{ body: 'grid gap-4 sm:grid-cols-3' }" class="border border-white/8 bg-white/[0.03] text-white shadow-[0_18px_50px_rgba(0,0,0,0.2)]">
        <div>
          <p class="text-xs uppercase tracking-wide text-slate-400">Servidores MCP</p>
          <p class="text-3xl font-semibold text-white">{{ stats.totalServers }}</p>
        </div>
        <div>
          <p class="text-xs uppercase tracking-wide text-slate-400">Host reciente</p>
          <p class="text-3xl font-semibold text-white">{{ stats.host }}</p>
        </div>
        <div>
          <p class="text-xs uppercase tracking-wide text-slate-400">Último nombre</p>
          <p class="text-3xl font-semibold text-white">{{ stats.newest?.name || '—' }}</p>
        </div>
      </UCard>

      <UCard class="border border-white/8 bg-white/[0.03] text-white shadow-[0_18px_50px_rgba(0,0,0,0.2)]" :ui="{ body: 'space-y-4' }">
        <template #header>
          <div class="flex items-center justify-between gap-4">
            <div>
              <h2 class="text-base font-semibold text-white">Crear MCP Server</h2>
              <p class="text-sm text-slate-300">Añade un nombre, una URL y una nota opcional.</p>
            </div>
            <UBadge color="neutral" variant="subtle">SQLite</UBadge>
          </div>
        </template>

        <UForm :state="createState" class="grid gap-4" @submit="onCreate">
          <UFieldGroup class="grid w-full gap-4">
            <UFormField name="name" label="Nombre" required class="w-full">
              <UInput v-model="createState.name" class="w-full" icon="i-lucide-link" placeholder="nuxtly-local-mcp" />
            </UFormField>

            <UFormField name="url" label="URL" required class="w-full">
              <UInput v-model="createState.url" class="w-full" icon="i-lucide-arrow-right" placeholder="http://127.0.0.1:3001/mcp" />
            </UFormField>
          </UFieldGroup>

          <UFormField name="description" label="Descripción" class="w-full">
            <UTextarea v-model="createState.description" class="w-full" autoresize :rows="3" placeholder="Local MCP endpoint exposed by this app." />
          </UFormField>

          <div class="flex items-center justify-center gap-3">
            <UButton type="submit" color="primary" :loading="formPending" :label="createActionLabel" icon="i-lucide-plus" />
            <UButton type="button" color="error" variant="soft" label="Cancelar" icon="i-lucide-x" @click="onCancelCreate" />
          </div>
        </UForm>
      </UCard>

      <div class="flex items-center justify-between gap-4 rounded-2xl border border-default bg-elevated px-4 py-3 text-sm text-muted">
        <span>Conectado con la misma API key <strong class="text-default">{{ apiKey ? 'guardada' : 'desconocida' }}</strong></span>
        <div class="flex items-center gap-2">
          <UButton color="neutral" variant="ghost" icon="i-lucide-refresh-cw" label="Actualizar" @click="onRefresh" />
        </div>
      </div>

      <UAlert v-if="error" color="error" variant="soft" icon="i-lucide-circle-alert" :title="error" />

      <div v-if="isLoading" class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <USkeleton v-for="index in 3" :key="index" class="h-44 rounded-xl" />
      </div>

      <UEmpty
        v-else-if="servers.length === 0"
        icon="i-lucide-link"
        title="Todavía no hay MCP Servers"
        description="Crea el primero con el formulario de arriba."
      />

      <div v-else class="space-y-4">
        <div class="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
          <div>
            <h2 class="text-base font-semibold text-white">MCP Servers</h2>
            <p class="text-sm text-slate-300">Gestiona los servidores guardados en SQLite.</p>
          </div>
          <div class="flex items-center gap-2">
            <UBadge color="neutral" variant="subtle">{{ servers.length }} activos</UBadge>
            <UButton
              color="neutral"
              variant="ghost"
              size="sm"
              square
              :icon="viewMode === 'cards' ? 'i-lucide-layout-grid' : 'i-lucide-list'"
              :aria-label="viewMode === 'cards' ? 'Cambiar a vista de lista' : 'Cambiar a vista de cards'"
              :title="viewMode === 'cards' ? 'Cambiar a vista de lista' : 'Cambiar a vista de cards'"
              @click="viewMode = viewMode === 'cards' ? 'list' : 'cards'"
            />
          </div>
        </div>

        <div :class="viewMode === 'cards' ? 'grid gap-4 md:grid-cols-2 xl:grid-cols-3' : 'grid gap-4'">
          <UCard
            v-for="server in servers"
            :key="server.id"
            :class="viewMode === 'cards' ? 'border border-white/8 bg-white/[0.03] text-white shadow-[0_18px_50px_rgba(0,0,0,0.2)]' : 'border border-white/8 bg-white/[0.03] text-white shadow-[0_18px_50px_rgba(0,0,0,0.2)] w-full'"
            :ui="{ body: 'space-y-4' }"
          >
            <template #header>
              <div class="space-y-2">
                <div :class="viewMode === 'cards' ? 'flex items-start justify-between gap-3' : 'flex flex-wrap items-start justify-between gap-3'">
                  <div>
                    <p class="text-xs uppercase tracking-[0.25em] text-slate-400">MCP Server</p>
                    <h3 class="text-lg font-semibold text-white">{{ server.name }}</h3>
                  </div>
                  <UBadge color="success" variant="soft">Activo</UBadge>
                </div>
                <p class="break-all text-sm text-slate-300">{{ server.url }}</p>
              </div>
            </template>

            <p class="text-sm leading-6 text-slate-300">
              {{ server.description || 'Sin descripción.' }}
            </p>

            <template #footer>
              <div class="space-y-3">
                <div :class="viewMode === 'cards' ? 'flex items-center justify-between gap-3 text-xs text-slate-400' : 'flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400'">
                  <span>Actualizado {{ new Date(server.updatedAt).toLocaleString() }}</span>
                  <span>{{ server.ownerName }}</span>
                </div>

                <div :class="viewMode === 'cards' ? 'flex flex-wrap gap-2' : 'flex flex-wrap gap-2 justify-end'">
                  <UButton color="neutral" variant="ghost" icon="i-lucide-copy" label="Copiar URL" @click="onCopy(server)" />
                  <UButton color="neutral" variant="ghost" :loading="configPending && selectedServer?.id === server.id" label="Ver config" @click="onCopyConfig(server)" />
                  <UButton color="neutral" variant="ghost" label="Exportar" @click="onExport(server)" />
                  <UButton color="neutral" variant="ghost" icon="i-lucide-pencil" label="Editar" @click="onEdit(server)" />
                  <UButton color="error" variant="ghost" icon="i-lucide-trash-2" label="Eliminar" @click="onDelete(server)" />
                </div>
              </div>
            </template>
          </UCard>
        </div>
      </div>

      <UModal v-model:open="configOpen" title="Configuración Cursor" description=".cursor/mcp.json">
        <template #body>
          <div class="space-y-4">
            <p class="text-sm text-slate-300">Copia esta configuración en <span class="font-medium text-white">.cursor/mcp.json</span> o úsala para exportarla manualmente.</p>
            <UTextarea :model-value="configText" autoresize :rows="10" readonly class="font-mono" />
          </div>
        </template>

        <template #footer>
          <UButton color="neutral" variant="outline" label="Cerrar" @click="configOpen = false" />
          <UButton color="primary" icon="i-lucide-copy" label="Copiar config" @click="copyConfigFromModal" />
        </template>
      </UModal>

      <UModal v-model:open="editOpen" :title="'Editar MCP Server'" :description="selectedServer?.id">
        <template #body>
          <UForm id="edit-mcp-server-form" :state="editState" class="grid gap-4" @submit="onSaveEdit">
            <div class="grid gap-4 lg:grid-cols-2">
              <UFormField name="name" label="Nombre" required>
                <UInput v-model="editState.name" icon="i-lucide-link" />
              </UFormField>

              <UFormField name="url" label="URL" required>
                <UInput v-model="editState.url" icon="i-lucide-arrow-right" />
              </UFormField>
            </div>

            <UFormField name="description" label="Descripción">
              <UTextarea v-model="editState.description" autoresize :rows="3" />
            </UFormField>
          </UForm>
        </template>

        <template #footer="{ close }">
          <UButton color="neutral" variant="outline" label="Cancelar" @click="close" />
          <UButton type="submit" form="edit-mcp-server-form" color="primary" :loading="editPending" label="Guardar cambios" />
        </template>
      </UModal>
    </div>
  </div>
</template>