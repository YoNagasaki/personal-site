<script setup>
import { computed, onMounted, onBeforeUnmount } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteChrome from './components/SiteChrome.vue'
import MiniPlayer from './components/MiniPlayer.vue'

const route = useRoute()
const isPortal = computed(() => route.path === '/')

function sparkle(event) {
  if (event.pointerType !== 'mouse' || event.button !== 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (event.target.closest('textarea, input, select, [contenteditable], .header-actions')) return
  for (let i = 0; i < 5; i++) {
    const star = document.createElement('span')
    star.className = 'click-star'
    star.setAttribute('aria-hidden', 'true')
    star.textContent = '✦'
    star.style.left = `${event.clientX}px`
    star.style.top = `${event.clientY}px`
    star.style.color = ['var(--stage-pink)', 'var(--stage-blue)', '#ffcc68'][i % 3]
    document.body.append(star)
    const angle = i * 72 + 12
    const animation = star.animate([
      { opacity: 1, transform: `rotate(${angle}deg) translateY(5px)` },
      { opacity: 0, transform: `rotate(${angle + 26}deg) translateY(${i % 2 ? 28 : 42}px) scale(.35)` }
    ], { duration: 500, easing: 'ease-out' })
    animation.onfinish = animation.oncancel = () => star.remove()
  }
}
onMounted(() => document.addEventListener('pointerdown', sparkle, { passive: true }))
onBeforeUnmount(() => document.removeEventListener('pointerdown', sparkle))
</script>

<template>
  <a class="skip-link" href="#main">跳到主要内容</a>
  <SiteHeader v-if="!isPortal" />
  <main id="main" class="site-main" :class="{ 'site-main--portal': isPortal }">
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>
  <SiteFooter v-if="!isPortal" />
  <div class="floating-controls" :class="{ 'on-portal': isPortal, 'on-arcade': route.name === 'arcade' }">
    <SiteChrome v-if="!isPortal" />
    <MiniPlayer :portal="isPortal" :arcade="route.name === 'arcade'" />
  </div>
</template>

<style scoped>
.site-main--portal {
  padding-bottom: 0;
}

.floating-controls {
  --edge: clamp(12px, 2vw, 24px);
  position: fixed;
  z-index: 45;
  right: max(var(--edge), env(safe-area-inset-right));
  bottom: calc(var(--edge) + env(safe-area-inset-bottom));
  display: grid;
  width: 368px;
  grid-template-columns: minmax(0, 1fr);
  justify-items: end;
  gap: 12px;
  max-width: calc(100% - 2 * var(--edge) - env(safe-area-inset-right) - env(safe-area-inset-left));
  pointer-events: none;
}
.floating-controls.on-portal { bottom: calc(54px + env(safe-area-inset-bottom)); }
/* 游乐场把迷你播放器停在标题旁，避免挡住最后一列游戏。 */
.on-arcade:has(.collapsed) {
  position: absolute;
  top: calc(var(--header-h) + 32px);
  right: max(16px, (100% - 1160px) / 2);
  bottom: auto;
}
.on-arcade:has(.collapsed) :deep(.back-to-top) {
  position: fixed;
  right: var(--edge);
  bottom: var(--edge);
}
@media (max-width: 760px) {
  .on-arcade:has(.collapsed) { top: calc(var(--header-h) + 12px); }
}
.site-footer { padding-bottom: calc(124px + env(safe-area-inset-bottom)); }
</style>