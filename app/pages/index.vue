<script setup lang="ts">
import ShortLinkManager from '~/components/short-links/ShortLinkManager.vue'
import McpServerManager from '~/components/mcp-servers/McpServerManager.vue'
import HomeFeatureGrid from '~/components/home/HomeFeatureGrid.vue'
import HomeHero from '~/components/home/HomeHero.vue'

const toast = useToast()
const managerRef = useTemplateRef<{ focusApiKey: () => void }>('managerRef')
const sectionState = reactive({
  links: true,
  api: true,
  mcp: true,
})
const mcpConfigOpen = ref(false)
const mcpConfigPending = ref(false)
const mcpConfigText = ref('')

function focusUnlock() {
  managerRef.value?.focusApiKey()
}

async function openMcpConfigPreview() {
  mcpConfigPending.value = true

  try {
    const response = await $fetch<{ config: { mcpServers: Record<string, { url: string }> } }>('/api/mcp-servers/config')
    mcpConfigText.value = `${JSON.stringify(response.config, null, 2)}\n`
    mcpConfigOpen.value = true
  } catch (input) {
    toast.add({
      title: 'No se pudo cargar la config',
      description: input instanceof Error ? input.message : 'No se pudo leer .cursor/mcp.json.',
      color: 'error',
      icon: 'i-lucide-circle-alert',
    })
  } finally {
    mcpConfigPending.value = false
  }
}

async function copyMcpConfig() {
  await navigator.clipboard.writeText(mcpConfigText.value)
}

const sections = [
  {
    id: 'links',
    label: '01',
    title: 'Links',
    description: 'Crea, lista, edita y archiva short links desde un panel dedicado.',
    accent: 'from-emerald-400/20 via-emerald-400/10 to-transparent',
  },
  {
    id: 'rest-api',
    label: '02',
    title: 'REST API',
    description: 'End points protegidos por API key para automatizar el ciclo completo.',
    accent: 'from-cyan-400/20 via-cyan-400/10 to-transparent',
  },
  {
    id: 'mcp-servers',
    label: '03',
    title: 'Servidores MCP',
    description: 'Gestiona servidores MCP, exporta su config y cópiala para Cursor.',
    accent: 'from-violet-400/20 via-violet-400/10 to-transparent',
  },
]
</script>

<template>
  <div class="min-h-screen overflow-hidden bg-[#0b1020] text-white">
    <header class="sticky top-0 z-30 border-b border-white/8 bg-[#0b1020]/80 backdrop-blur-xl">
      <UContainer class="flex h-16 items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="grid size-9 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/20">
            <UIcon name="i-lucide-sparkles" class="size-4" />
          </div>
          <div>
            <p class="text-sm font-semibold text-white">Nuxtly</p>
            <p class="text-xs text-slate-400">Short links + MCP</p>
          </div>
        </div>

        <div class="hidden items-center gap-3 sm:flex">
          <UButton color="neutral" variant="ghost" label="API" icon="i-lucide-code" to="/api/short-links" target="_blank" />
          <UButton color="primary" variant="solid" label="Acceder" icon="i-lucide-arrow-right" @click="focusUnlock" />
        </div>
      </UContainer>
    </header>

    <main>
      <UContainer class="relative py-10 sm:py-14 lg:py-16">
        <HomeHero @focus-unlock="focusUnlock" />
      </UContainer>

      <UContainer class="pb-6 sm:pb-8 lg:pb-10">
        <div class="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </UContainer>

      <UContainer class="pb-8 sm:pb-10 lg:pb-12">
        <div class="grid gap-4 md:grid-cols-3">
          <a
            v-for="section in sections"
            :key="section.id"
            :href="`#${section.id}`"
            class="group relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-5 text-left transition-transform duration-300 hover:-translate-y-1 hover:border-white/20"
          >
            <div :class="['absolute inset-0 bg-gradient-to-br opacity-80 transition-opacity duration-300 group-hover:opacity-100', section.accent]" />
            <div class="relative space-y-3">
              <p class="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">{{ section.label }}</p>
              <h2 class="text-xl font-semibold text-white">{{ section.title }}</h2>
              <p class="text-sm leading-6 text-slate-300">{{ section.description }}</p>
            </div>
          </a>
        </div>
      </UContainer>

      <UContainer class="pb-6 sm:pb-8 lg:pb-10">
        <div class="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </UContainer>

      <UContainer class="pb-8 sm:pb-12 lg:pb-16">
        <HomeFeatureGrid />
      </UContainer>

      <UContainer class="pb-6 sm:pb-8 lg:pb-10">
        <div class="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </UContainer>

      <UContainer class="pb-16 sm:pb-20 lg:pb-24">
        <section id="links" class="scroll-mt-24">
          <div class="mb-4 flex items-end justify-between gap-4">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300/80">01 · Links</p>
              <h2 class="mt-2 text-3xl font-semibold text-white sm:text-4xl">Short links operativos</h2>
              <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                Este panel concentra la gestión diaria de enlaces: creación, edición, archivado y restauración.
              </p>
            </div>
            <UButton
              color="neutral"
              variant="soft"
              size="sm"
              square
              :icon="sectionState.links ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
              :aria-label="sectionState.links ? 'Contraer sección de links' : 'Expandir sección de links'"
              :title="sectionState.links ? 'Contraer sección de links' : 'Expandir sección de links'"
              @click="sectionState.links = !sectionState.links"
            />
          </div>
          <div class="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-[0_24px_80px_rgba(0,0,0,0.24)]">
            <div class="h-1 bg-gradient-to-r from-emerald-300 via-emerald-400 to-transparent" />
            <div class="p-4 sm:p-6">
              <div class="mb-4 flex items-center justify-between gap-4 rounded-2xl border border-emerald-400/15 bg-emerald-400/5 px-4 py-3 text-sm text-emerald-100">
                <span>CRUD completo para enlaces cortos, con soporte de archivado y restauración.</span>
                <UBadge color="success" variant="soft">CRUD</UBadge>
              </div>
              <Transition name="fade-slide">
                <div v-show="sectionState.links">
                  <ShortLinkManager ref="managerRef" />
                </div>
              </Transition>
            </div>
          </div>
        </section>
      </UContainer>

      <UContainer class="pb-6 sm:pb-8 lg:pb-10">
        <div class="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </UContainer>

      <UContainer class="pb-16 sm:pb-20 lg:pb-24">
        <section id="rest-api" class="scroll-mt-24">
          <div class="mb-4 flex items-end justify-between gap-4">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/80">02 · REST API</p>
              <h2 class="mt-2 text-3xl font-semibold text-white sm:text-4xl">Endpoints y autenticación</h2>
              <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                La API REST usa la misma API key que el panel. Desde aquí puedes probar el backend y copiar la ruta pública.
              </p>
            </div>
            <UButton
              color="neutral"
              variant="soft"
              size="sm"
              square
              :icon="sectionState.api ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
              :aria-label="sectionState.api ? 'Contraer sección de REST API' : 'Expandir sección de REST API'"
              :title="sectionState.api ? 'Contraer sección de REST API' : 'Expandir sección de REST API'"
              @click="sectionState.api = !sectionState.api"
            />
          </div>
          <div class="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-[0_24px_80px_rgba(0,0,0,0.24)]">
            <div class="h-1 bg-gradient-to-r from-cyan-300 via-cyan-400 to-transparent" />
            <div class="p-4 sm:p-6">
              <div class="mb-4 flex items-center justify-between gap-4 rounded-2xl border border-cyan-400/15 bg-cyan-400/5 px-4 py-3 text-sm text-cyan-100">
                <span>End points protegidos por API key para leer, crear, editar y archivar short links.</span>
                <UButton color="neutral" variant="soft" label="Abrir API" icon="i-lucide-code" to="/api/short-links" target="_blank" />
              </div>
              <Transition name="fade-slide">
                <div v-show="sectionState.api">
                  <div class="grid gap-4 lg:grid-cols-2">
                    <UCard class="border border-white/8 bg-black/20 text-white" :ui="{ body: 'space-y-3' }">
                      <template #header>
                        <div>
                          <p class="text-xs uppercase tracking-[0.35em] text-cyan-300/80">GET /api/short-links</p>
                          <h3 class="mt-2 text-lg font-semibold text-white">Listar enlaces</h3>
                        </div>
                      </template>
                      <p class="text-sm leading-6 text-slate-300">Devuelve los enlaces activos o archivados según el filtro. Es la vista base para integraciones y automatizaciones.</p>
                    </UCard>

                    <UCard class="border border-white/8 bg-black/20 text-white" :ui="{ body: 'space-y-3' }">
                      <template #header>
                        <div>
                          <p class="text-xs uppercase tracking-[0.35em] text-cyan-300/80">POST /api/short-links</p>
                          <h3 class="mt-2 text-lg font-semibold text-white">Crear y editar</h3>
                        </div>
                      </template>
                      <p class="text-sm leading-6 text-slate-300">Protegido por API key, soporta alta, edición, archivado y restauración con una única autenticación.</p>
                    </UCard>
                  </div>
                </div>
              </Transition>
            </div>
          </div>
        </section>
      </UContainer>

      <UContainer class="pb-6 sm:pb-8 lg:pb-10">
        <div class="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </UContainer>

      <UContainer class="pb-16 sm:pb-20 lg:pb-24">
        <section id="mcp-servers" class="scroll-mt-24">
          <div class="mb-4 flex items-end justify-between gap-4">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.35em] text-violet-300/80">03 · Servidores MCP</p>
              <h2 class="mt-2 text-3xl font-semibold text-white sm:text-4xl">Conecta con tus agentes preferidos</h2>
              <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                Los MCP Servers se pueden crear, listar, editar, exportar y borrar desde la app, con el config listo para pegar.
              </p>
            </div>
            <UButton
              color="neutral"
              variant="soft"
              size="sm"
              square
              :icon="sectionState.mcp ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
              :aria-label="sectionState.mcp ? 'Contraer sección de servidores MCP' : 'Expandir sección de servidores MCP'"
              :title="sectionState.mcp ? 'Contraer sección de servidores MCP' : 'Expandir sección de servidores MCP'"
              @click="sectionState.mcp = !sectionState.mcp"
            />
          </div>
          <div class="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-[0_24px_80px_rgba(0,0,0,0.24)]">
            <div class="h-1 bg-gradient-to-r from-violet-300 via-violet-400 to-transparent" />
            <div class="p-4 sm:p-6">
              <div class="mb-4 flex items-center justify-between gap-4 rounded-2xl border border-violet-400/15 bg-violet-400/5 px-4 py-3 text-sm text-violet-100">
                <span>Gestiona MCP Servers, exporta el config y cópialo para Cursor desde aquí.</span>
                <UButton color="neutral" variant="soft" :loading="mcpConfigPending" label="Ver config" icon="i-lucide-code" @click="openMcpConfigPreview" />
              </div>
              <Transition name="fade-slide">
                <div v-show="sectionState.mcp">
                  <McpServerManager @focus-unlock="focusUnlock" />
                </div>
              </Transition>
            </div>
          </div>
        </section>
      </UContainer>

      <UModal v-model:open="mcpConfigOpen" title="Configuración Cursor" description=".cursor/mcp.json">
        <template #body>
          <div class="space-y-4">
            <p class="text-sm text-slate-300">Copia esta configuración en <span class="font-medium text-white">.cursor/mcp.json</span> o úsala para exportarla manualmente.</p>
            <UTextarea :model-value="mcpConfigText" autoresize :rows="10" readonly class="font-mono" />
          </div>
        </template>

        <template #footer>
          <UButton color="neutral" variant="outline" label="Cerrar" @click="mcpConfigOpen = false" />
          <UButton color="primary" icon="i-lucide-copy" label="Copiar config" @click="copyMcpConfig" />
        </template>
      </UModal>
    </main>
  </div>
</template>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 180ms ease, transform 180ms ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
