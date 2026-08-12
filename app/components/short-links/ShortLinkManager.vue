<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useToast } from '#imports'
import ShortLinkForm from './ShortLinkForm.vue'
import ShortLinkEditModal from './ShortLinkEditModal.vue'
import ShortLinkList from './ShortLinkList.vue'
import { useShortLinks } from '~/composables/useShortLinks'
import type { ShortLink, ShortLinkFormState } from '~/types/short-link'

const toast = useToast()
const requestUrl = useRequestURL()
const formRef = useTemplateRef<{ reset: () => void }>('formRef')

const {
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
} = useShortLinks()

const authDraft = ref(apiKey.value ?? '')
const formPending = ref(false)
const authPending = ref(false)
const editOpen = ref(false)
const editPending = ref(false)
const selectedLink = ref<ShortLink | null>(null)
const viewMode = ref<'cards' | 'list'>('cards')

const createState = reactive<ShortLinkFormState>({
  code: undefined,
  title: undefined,
  originalUrl: '',
  description: undefined,
})

const stats = computed(() => ({
  totalLinks: links.value.length,
  totalClicks: links.value.reduce((sum, link) => sum + link.clickCount, 0),
  mostRecent: links.value[0] ?? null,
}))

const dashboardUrl = computed(() => `${requestUrl.origin}/r`)
const listLabel = computed(() => includeArchived.value ? 'Enlaces archivados' : 'Enlaces activos')

function focusApiKey() {
  const input = document.getElementById('shortlinks-api-key') as HTMLInputElement | null
  input?.focus()
  input?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

defineExpose({ focusApiKey })

async function onAuthenticate() {
  authPending.value = true

  try {
    await authenticate(authDraft.value)
    toast.add({
      title: 'API key guardada',
      description: 'El panel ya está conectado al store de short links.',
      color: 'success',
      icon: 'i-lucide-check-circle',
    })
  } catch (input) {
    toast.add({
      title: 'Autenticación fallida',
      description: input instanceof Error ? input.message : 'No se pudo validar esa clave.',
      color: 'error',
      icon: 'i-lucide-circle-alert',
    })
  } finally {
    authPending.value = false
  }
}

async function onCreate(payload: ShortLinkFormState) {
  formPending.value = true

  try {
    const created = await createShortLink(payload)
    toast.add({
      title: 'Enlace creado',
      description: `${dashboardUrl.value}/${created.code} ahora apunta a ${created.originalUrl}`,
      color: 'success',
      icon: 'i-lucide-link',
    })

    createState.code = undefined
    createState.title = undefined
    createState.originalUrl = ''
    createState.description = undefined
    formRef.value?.reset()
  } catch (input) {
    toast.add({
      title: 'No se pudo crear',
      description: input instanceof Error ? input.message : 'No se pudo crear el short link.',
      color: 'error',
      icon: 'i-lucide-circle-alert',
    })
  } finally {
    formPending.value = false
  }
}

async function onCopy(link: ShortLink) {
  await navigator.clipboard.writeText(`${dashboardUrl.value}/${link.code}`)
  toast.add({
    title: 'Copiado',
    description: `${dashboardUrl.value}/${link.code} se copió al portapapeles.`,
    color: 'primary',
    icon: 'i-lucide-copy',
  })
}

async function onArchive(link: ShortLink) {
  try {
    await deleteShortLink(link.code)
    toast.add({
      title: 'Enlace archivado',
      description: `El short link ${link.code} ya no aparece en la lista activa.`,
      color: 'success',
      icon: 'i-lucide-archive',
    })
  } catch (input) {
    toast.add({
      title: 'No se pudo archivar',
      description: input instanceof Error ? input.message : 'No se pudo archivar el short link.',
      color: 'error',
      icon: 'i-lucide-circle-alert',
    })
  }
}

function onEdit(link: ShortLink) {
  selectedLink.value = link
  editOpen.value = true
}

async function onRestore(link: ShortLink) {
  try {
    await updateShortLink(link.code, { deletedAt: null })
    toast.add({
      title: 'Enlace restaurado',
      description: `El short link ${link.code} vuelve a estar activo.`,
      color: 'success',
      icon: 'i-lucide-undo-2',
    })
  } catch (input) {
    toast.add({
      title: 'No se pudo restaurar',
      description: input instanceof Error ? input.message : 'No se pudo restaurar el short link.',
      color: 'error',
      icon: 'i-lucide-circle-alert',
    })
  }
}

async function onSaveEdit(payload: ShortLinkFormState & { deletedAt?: string | null }) {
  if (!selectedLink.value) {
    return
  }

  editPending.value = true

  try {
    const updated = await updateShortLink(selectedLink.value.code, {
      code: payload.code,
      title: payload.title,
      originalUrl: payload.originalUrl,
      description: payload.description,
      deletedAt: selectedLink.value.deletedAt,
    })

    toast.add({
      title: 'Enlace actualizado',
      description: `${updated.code} ahora apunta a ${updated.originalUrl}`,
      color: 'success',
      icon: 'i-lucide-check-circle',
    })
    editOpen.value = false
    selectedLink.value = null
  } catch (input) {
    toast.add({
      title: 'No se pudo actualizar',
      description: input instanceof Error ? input.message : 'No se pudo guardar el short link.',
      color: 'error',
      icon: 'i-lucide-circle-alert',
    })
  } finally {
    editPending.value = false
  }
}

async function onRefresh() {
  await refreshLinks()
}
</script>

<template>
  <div class="space-y-6">
    <UCard v-if="!isAuthenticated">
      <template #header>
        <div class="space-y-1">
          <h2 class="text-lg font-semibold text-highlighted">Desbloquea el panel</h2>
          <p class="text-sm text-muted">Introduce una API key para gestionar el store de short links.</p>
        </div>
      </template>

      <div class="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <UFormField name="apiKey" label="API key">
          <UInput
            id="shortlinks-api-key"
            v-model="authDraft"
            type="password"
            placeholder="dev-local-shortlinks-key"
            icon="i-lucide-key"
          />
        </UFormField>

        <UButton color="primary" :loading="authPending" label="Desbloquear" icon="i-lucide-arrow-right" @click="onAuthenticate" />
      </div>

      <template #footer>
        <p class="text-sm text-muted">
          El desarrollo local usa la key sembrada salvo que definas <code>SHORTLINKS_DEFAULT_API_KEY</code>.
        </p>
      </template>
    </UCard>

    <div v-else class="space-y-6">
      <UCard :ui="{ body: 'grid gap-4 sm:grid-cols-3' }">
        <div>
          <p class="text-xs uppercase tracking-wide text-muted">Enlaces cortos</p>
          <p class="text-3xl font-semibold text-highlighted">{{ stats.totalLinks }}</p>
        </div>
        <div>
          <p class="text-xs uppercase tracking-wide text-muted">Clics totales</p>
          <p class="text-3xl font-semibold text-highlighted">{{ stats.totalClicks }}</p>
        </div>
        <div>
          <p class="text-xs uppercase tracking-wide text-muted">Último código</p>
          <p class="text-3xl font-semibold text-highlighted">{{ stats.mostRecent?.code || '—' }}</p>
        </div>
      </UCard>

      <div class="flex items-center justify-between gap-3 rounded-2xl border border-default bg-elevated p-3">
        <div>
          <p class="text-sm font-medium text-highlighted">{{ listLabel }}</p>
          <p class="text-xs text-muted">Alterna entre los enlaces activos y archivados.</p>
        </div>
        <div class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1">
          <UButton
            :color="!includeArchived ? 'primary' : 'neutral'"
            :variant="!includeArchived ? 'solid' : 'outline'"
            label="Activos"
            icon="i-lucide-check"
            @click="includeArchived = false"
          />
          <UButton
            :color="includeArchived ? 'primary' : 'neutral'"
            :variant="includeArchived ? 'solid' : 'outline'"
            label="Archivados"
            icon="i-lucide-archive"
            @click="includeArchived = true"
          />
        </div>
      </div>

      <ShortLinkForm ref="formRef" :pending="formPending" @submit="onCreate" />

      <ShortLinkList
        :links="links"
        :pending="isLoading"
        :base-url="dashboardUrl"
        :show-archived="includeArchived"
        :view-mode="viewMode"
        @toggle-view-mode="viewMode = viewMode === 'cards' ? 'list' : 'cards'"
        @copy="onCopy"
        @archive="onArchive"
        @restore="onRestore"
        @edit="onEdit"
      />

      <div class="flex items-center justify-between gap-4 rounded-2xl border border-default bg-elevated px-4 py-3 text-sm text-muted">
        <span>Conectado como <strong class="text-default">{{ apiKey ? 'usuario autenticado' : 'invitado' }}</strong></span>
        <div class="flex items-center gap-2">
          <UButton color="neutral" variant="ghost" icon="i-lucide-refresh-cw" label="Actualizar" @click="onRefresh" />
          <UButton color="neutral" variant="ghost" icon="i-lucide-log-out" label="Salir" @click="signOut" />
        </div>
      </div>

      <UAlert v-if="error" color="error" variant="soft" icon="i-lucide-circle-alert" :title="error" />

      <ShortLinkEditModal
        v-model:open="editOpen"
        :link="selectedLink"
        :pending="editPending"
        @submit="onSaveEdit"
      />
    </div>
  </div>
</template>