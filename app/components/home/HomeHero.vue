<script setup lang="ts">
const emit = defineEmits<{
  focusUnlock: []
}>()
</script>

<template>
  <section class="hero-shell relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0f162b] px-6 py-12 shadow-[0_40px_120px_rgba(0,0,0,0.45)] sm:px-10 sm:py-16 lg:px-16 lg:py-20">
    <div class="hero-glow hero-glow-left" />
    <div class="hero-glow hero-glow-right" />

    <div class="relative mx-auto flex max-w-5xl flex-col items-center text-center">
      <UBadge color="success" variant="soft" class="mb-5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-emerald-200">
        Short links + Model Context Protocol
      </UBadge>

      <h1 class="max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
        Acorta enlaces.
        <span class="block text-emerald-300">Automatízalos con IA.</span>
      </h1>

      <p class="mt-5 max-w-3xl text-base leading-7 text-slate-400 sm:text-lg">
        Nuxtly convierte URLs largas en short links limpios que puedes gestionar desde una home visual, una API REST
        y un asistente IA vía MCP con la misma API key.
      </p>

      <div class="mt-8 flex flex-col items-center gap-3 sm:flex-row">
        <UButton
          color="primary"
          variant="solid"
          size="lg"
          class="min-w-44 justify-center"
          label="Empezar gratis"
          icon="i-lucide-arrow-right"
          @click="emit('focusUnlock')"
        />
        <UButton
          color="neutral"
          variant="subtle"
          size="lg"
          class="min-w-44 justify-center border border-white/10 bg-white/5 text-white hover:bg-white/10"
          label="Iniciar sesión"
          icon="i-lucide-link"
          @click="emit('focusUnlock')"
        />
      </div>

      <div class="mt-8 w-full max-w-4xl">
        <div class="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 p-3 shadow-2xl shadow-black/30">
          <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(74,222,128,0.18),transparent_55%)]" />
          <div class="relative aspect-[16/9] overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#0b1224]">
            <div class="hero-video-grid absolute inset-0" />

            <div class="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3 py-1.5 text-xs text-slate-300 backdrop-blur-md">
              <span class="size-2 rounded-full bg-emerald-400" />
              Demo en vivo
            </div>

            <div class="absolute inset-0 flex items-center justify-center">
              <button
                type="button"
                class="hero-play grid size-20 place-items-center rounded-full bg-[#6d5efc] text-white shadow-[0_20px_60px_rgba(109,94,252,0.45)] ring-8 ring-white/10 transition-transform duration-300 hover:scale-105"
                @click="emit('focusUnlock')"
              >
                <UIcon name="i-lucide-arrow-right" class="ml-1 size-7" />
              </button>
            </div>

            <div class="absolute bottom-5 left-5 right-5 grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
              <div class="rounded-2xl border border-white/10 bg-black/30 p-4 text-left backdrop-blur-md">
                <p class="text-xs uppercase tracking-[0.35em] text-emerald-300/80">Preview</p>
                <div class="mt-2 flex items-center gap-2 text-sm text-white">
                  <span class="rounded-full bg-emerald-400/15 px-2.5 py-1 text-emerald-300">/launch</span>
                  <span class="text-slate-300">→</span>
                  <span class="truncate text-slate-200">https://example.com/new-product-launch</span>
                </div>
              </div>

              <div class="rounded-2xl border border-white/10 bg-black/30 p-4 text-left backdrop-blur-md">
                <div class="flex items-center justify-between gap-3 text-xs text-slate-300">
                  <span>Clicks hoy</span>
                  <span class="font-semibold text-emerald-300">+128%</span>
                </div>
                <div class="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                  <div class="hero-progress h-full w-[72%] rounded-full bg-gradient-to-r from-emerald-300 via-emerald-400 to-cyan-300" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-glow {
  position: absolute;
  border-radius: 9999px;
  filter: blur(64px);
  opacity: 0.7;
  pointer-events: none;
}

.hero-glow-left {
  left: -4rem;
  top: 4rem;
  height: 18rem;
  width: 18rem;
  background: rgba(16, 185, 129, 0.14);
}

.hero-glow-right {
  right: -5rem;
  top: 2rem;
  height: 20rem;
  width: 20rem;
  background: rgba(109, 94, 252, 0.22);
}

.hero-video-grid {
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    radial-gradient(circle at center, rgba(16, 185, 129, 0.22), transparent 40%);
  background-size: 44px 44px, 44px 44px, 100% 100%;
  animation: drift 20s linear infinite;
}

.hero-play {
  animation: pulse 3.5s ease-in-out infinite;
}

.hero-progress {
  animation: grow 4.5s ease-in-out infinite;
}

@keyframes drift {
  0% {
    transform: translate3d(0, 0, 0);
  }

  100% {
    transform: translate3d(-44px, -44px, 0);
  }
}

@keyframes pulse {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(109, 94, 252, 0.45);
  }

  50% {
    box-shadow: 0 0 0 20px rgba(109, 94, 252, 0);
  }
}

@keyframes grow {
  0%,
  100% {
    width: 72%;
  }

  50% {
    width: 84%;
  }
}
</style>