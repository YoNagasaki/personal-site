<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import BandDecor from './BandDecor.vue'

const progress = ref(0)
const showTop = ref(false)
let rafId = 0

function updateScroll() {
  rafId = 0
  const doc = document.documentElement
  const scrollable = doc.scrollHeight - window.innerHeight
  const y = window.scrollY || doc.scrollTop || 0
  progress.value = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0
  showTop.value = y > 320
}

function onScroll() {
  if (!rafId) {
    rafId = window.requestAnimationFrame(updateScroll)
  }
}

function scrollToTop() {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
}

onMounted(() => {
  updateScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  if (rafId) window.cancelAnimationFrame(rafId)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<template>
  <div class="scroll-progress" aria-hidden="true">
    <span class="scroll-progress-bar" :style="{ transform: `scaleX(${progress})` }"></span>
  </div>

  <Transition name="top-btn">
    <button
      v-if="showTop"
      class="back-to-top"
      type="button"
      aria-label="回到顶部"
      title="回到顶部"
      @click="scrollToTop"
    >
      <BandDecor kind="pick" class="back-to-top-pick" />
      <svg class="back-to-top-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m6 14 6-6 6 6" />
      </svg>
    </button>
  </Transition>
</template>

<style scoped>
.scroll-progress {
  position: fixed;
  top: var(--header-h);
  left: 0;
  right: 0;
  z-index: 49;
  height: 2.5px;
  pointer-events: none;
  background: transparent;
}

.scroll-progress-bar {
  display: block;
  width: 100%;
  height: 100%;
  transform-origin: left center;
  background: linear-gradient(90deg, var(--accent), var(--accent-2) 55%, #f47b9a);
  box-shadow: 0 0 10px color-mix(in srgb, var(--accent-2) 60%, transparent);
  transition: transform 80ms linear;
}

.back-to-top {
  position: relative;
  pointer-events: auto;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--accent) 28%, var(--border));
  border-radius: 50%;
  color: var(--accent);
  background: color-mix(in srgb, var(--surface) 84%, transparent);
  box-shadow: var(--shadow), inset 0 1px 0 rgba(255, 255, 255, 0.35);
  backdrop-filter: blur(16px);
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, color 0.22s ease;
}

.back-to-top-pick {
  position: absolute;
  width: 30px;
  height: 30px;
  opacity: 0.22;
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.back-to-top-arrow {
  position: relative;
  z-index: 1;
  width: 20px;
  height: 20px;
}

.back-to-top:hover {
  transform: translateY(-3px);
  color: #f47b9a;
  border-color: color-mix(in srgb, #f47b9a 48%, var(--border));
  box-shadow: 0 16px 32px -12px color-mix(in srgb, var(--accent) 55%, transparent);
}

.back-to-top:hover .back-to-top-pick {
  opacity: 0.38;
  transform: rotate(-10deg) scale(1.08);
}

.top-btn-enter-active,
.top-btn-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.top-btn-enter-from,
.top-btn-leave-to {
  opacity: 0;
  transform: translateY(12px) scale(0.92);
}

@media (max-width: 600px) {
  .scroll-progress {
    top: 60px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .scroll-progress-bar,
  .back-to-top,
  .back-to-top-pick,
  .top-btn-enter-active,
  .top-btn-leave-active {
    transition: none;
  }
}
</style>
