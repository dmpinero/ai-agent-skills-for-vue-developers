<script setup lang="ts">
import { computed, reactive } from 'vue'
import { z } from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'
import type { ShortLinkFormState } from '~/types/short-link'

const optionalText = <T extends z.ZodTypeAny>(schema: T) => z.preprocess((value) => {
  if (typeof value === 'string' && value.trim() === '') {
    return undefined
  }

  return value
}, schema.optional())

const schema = z.object({
  code: optionalText(z.string().trim().min(3, 'Code must have at least 3 characters.').max(32, 'Code must have 32 characters or fewer.')),
  title: optionalText(z.string().trim().min(1, 'Title cannot be empty.').max(120, 'Title must have 120 characters or fewer.')),
  originalUrl: z.string().url('Enter a valid http or https URL.'),
  description: optionalText(z.string().trim().max(240, 'Description must have 240 characters or fewer.')),
})

type Schema = z.output<typeof schema>

const props = defineProps<{ pending: boolean }>()

const emit = defineEmits<{
  submit: [payload: Schema]
}>()

const state = reactive<ShortLinkFormState>({
  code: undefined,
  title: undefined,
  originalUrl: '',
  description: undefined,
})

const actionLabel = computed(() => props.pending ? 'Creando...' : 'Crear enlace')

function onSubmit(event: FormSubmitEvent<Schema>) {
  emit('submit', event.data)
}

function reset() {
  state.code = undefined
  state.title = undefined
  state.originalUrl = ''
  state.description = undefined
}

function onCancel() {
  reset()
}

defineExpose({ reset })
</script>

<template>
  <UCard>
    <template #header>
      <div class="flex items-center justify-between gap-4">
        <div>
          <h2 class="text-base font-semibold text-highlighted">Crear enlace</h2>
          <p class="text-sm text-muted">Añade destino, código opcional y metadatos.</p>
        </div>
        <UBadge color="neutral" variant="subtle">MVP</UBadge>
      </div>
    </template>

    <UForm :schema="schema" :state="state" class="grid gap-4" @submit="onSubmit">
      <UFieldGroup class="grid w-full gap-4">
        <UFormField name="originalUrl" label="URL destino" required class="w-full">
          <UInput v-model="state.originalUrl" class="w-full" icon="i-lucide-link" placeholder="https://example.com/tu-pagina" />
        </UFormField>

        <UFormField name="code" label="Código personalizado" description="Opcional. Déjalo en blanco para generarlo automáticamente." class="w-full">
          <UInput v-model="state.code" class="w-full" icon="i-lucide-hash" placeholder="lanzamiento-2026" />
        </UFormField>

        <UFormField name="title" label="Título" description="Visible en el panel." class="w-full">
          <UInput v-model="state.title" class="w-full" icon="i-lucide-text" placeholder="Campaña de lanzamiento" />
        </UFormField>
      </UFieldGroup>

      <UFormField name="description" label="Descripción" description="Nota breve para uso interno." class="w-full">
        <UTextarea v-model="state.description" class="w-full" autoresize :rows="3" placeholder="Landing de marketing para el nuevo lanzamiento" />
      </UFormField>

      <div class="flex items-center justify-center gap-3">
        <UButton type="submit" color="primary" :loading="pending" :label="actionLabel" icon="i-lucide-plus" />
        <UButton type="button" color="error" variant="soft" label="Cancelar" icon="i-lucide-x" @click="onCancel" />
      </div>
    </UForm>
  </UCard>
</template>