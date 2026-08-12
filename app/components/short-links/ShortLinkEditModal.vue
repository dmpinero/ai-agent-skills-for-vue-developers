<script setup lang="ts">
import { reactive, watch } from 'vue'
import { z } from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'
import type { ShortLink } from '~/types/short-link'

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
  deletedAt: z.string().nullable().optional(),
})

type Schema = z.output<typeof schema>

const open = defineModel<boolean>('open', { required: true })

const props = defineProps<{
  link: ShortLink | null
  pending: boolean
}>()

const emit = defineEmits<{
  submit: [payload: Schema]
}>()

const state = reactive<Schema>({
  code: undefined,
  title: undefined,
  originalUrl: '',
  description: undefined,
  deletedAt: null,
})

watch(() => props.link, (link) => {
  state.code = link?.code
  state.title = link?.title ?? undefined
  state.originalUrl = link?.originalUrl ?? ''
  state.description = link?.description ?? undefined
  state.deletedAt = link?.deletedAt ?? null
}, { immediate: true })

function onSubmit(event: FormSubmitEvent<Schema>) {
  emit('submit', event.data)
}
</script>

<template>
  <UModal v-model:open="open" :title="link?.deletedAt ? 'Restaurar enlace' : 'Editar enlace'" :description="link?.code">
    <template #body>
      <UForm id="edit-link-form" :schema="schema" :state="state" class="grid gap-4" @submit="onSubmit">
        <UFormField name="originalUrl" label="URL destino" required>
          <UInput v-model="state.originalUrl" icon="i-lucide-link" />
        </UFormField>

        <UFormField name="code" label="Código personalizado" description="Mantén el actual o cámbialo.">
          <UInput v-model="state.code" icon="i-lucide-hash" />
        </UFormField>

        <UFormField name="title" label="Título">
          <UInput v-model="state.title" icon="i-lucide-text" />
        </UFormField>

        <UFormField name="description" label="Descripción">
          <UTextarea v-model="state.description" autoresize :rows="3" />
        </UFormField>
      </UForm>
    </template>

    <template #footer="{ close }">
      <UButton color="neutral" variant="outline" label="Cancelar" @click="close" />
      <UButton type="submit" form="edit-link-form" color="primary" :loading="pending" :label="link?.deletedAt ? 'Restaurar' : 'Guardar cambios'" />
    </template>
  </UModal>
</template>