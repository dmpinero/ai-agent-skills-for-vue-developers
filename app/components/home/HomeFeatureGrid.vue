<script setup lang="ts">
const features = [
  {
    icon: 'i-lucide-link',
    title: 'Links instantáneos',
    description: 'Códigos automáticos o alias personalizados con clics registrados y estado de archivado.',
  },
  {
    icon: 'i-lucide-arrow-right',
    title: 'REST API',
    description: 'CRUD completo protegido por API key para crear, leer, editar, archivar y restaurar enlaces.',
  },
  {
    icon: 'i-lucide-archive',
    title: 'Servidores MCP',
    description: 'Crea, lista y edita servidores MCP desde la app con la misma API key.',
  },
]
</script>

<template>
  <div class="grid gap-4 md:grid-cols-3">
    <UCard
      v-for="feature in features"
      :key="feature.title"
      class="border border-white/8 bg-white/[0.03] text-white shadow-[0_18px_50px_rgba(0,0,0,0.2)]"
      :ui="{ body: 'space-y-4' }"
    >
      <template #header>
        <div class="flex items-center gap-3">
          <div class="grid size-10 place-items-center rounded-2xl bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/20">
            <UIcon :name="feature.icon" class="size-5" />
          </div>
          <h3 class="text-lg font-semibold text-white">{{ feature.title }}</h3>
        </div>
      </template>

      <p class="text-sm leading-6 text-slate-300">
        {{ feature.description }}
      </p>
    </UCard>
  </div>
</template>