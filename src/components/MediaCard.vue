<script setup>
import { computed, onMounted, ref, watch } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  status: { type: String, default: '' },
  rating: { type: [Number, String], default: null },
  comment: { type: String, default: '' },
  tags: { type: Array, default: () => [] },
  accent: { type: String, default: 'linear-gradient(135deg,#4f63f5,#8b5cf6)' },
  cover: { type: String, default: '' },
  coverReferrerPolicy: { type: String, default: undefined },
  coverLink: { type: String, default: '' }
})

const imageFailed = ref(false)
const imageLoaded = ref(false)
const imgRef = ref(null)

watch(
  () => props.cover,
  () => {
    imageFailed.value = false
    imageLoaded.value = false
  }
)

onMounted(() => {
  if (imgRef.value?.complete && imgRef.value.naturalWidth > 0) {
    imageLoaded.value = true
  }
})

const showImage = computed(() => Boolean(props.cover) && !imageFailed.value)
const initial = computed(() => Array.from(props.title)[0] || '?')

function tiltCover(event) {
  if (event.pointerType !== 'mouse' || !props.coverLink || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const card = event.currentTarget
  const rect = card.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height
  card.style.setProperty('--tilt-x', `${(0.5 - y) * 4}deg`)
  card.style.setProperty('--tilt-y', `${(x - 0.5) * 5}deg`)
}

const tone = computed(() => {
  const map = {
    在看: 'active',
    在玩: 'active',
    看完: 'done',
    已通关: 'done',
    想看: 'plan',
    搁置: 'paused'
  }
  return map[props.status] || 'plan'
})
</script>

<template>
  <article class="media-card card card-hover" :class="{ 'anime-art': coverLink }" @pointermove="tiltCover">
    <component
      :is="coverLink ? 'a' : 'div'"
      class="cover"
      :class="{ 'cover-link': coverLink, 'is-loading': showImage && !imageLoaded }"
      :style="showImage ? undefined : { background: accent }"
      :href="coverLink || undefined"
      :target="coverLink ? '_blank' : undefined"
      :rel="coverLink ? 'noopener noreferrer' : undefined"
      :aria-label="coverLink ? `在新标签页打开《${title}》的番剧详情` : undefined"
    >
      <img
        v-if="showImage"
        ref="imgRef"
        :src="cover"
        :alt="`${title} 封面`"
        :class="{ 'is-loaded': imageLoaded }"
        loading="lazy"
        decoding="async"
        :referrerpolicy="coverReferrerPolicy"
        @load="imageLoaded = true"
        @error="imageFailed = true"
      />
      <span v-else class="glyph" aria-hidden="true">{{ initial }}</span>
      <span v-if="status" class="status" :class="`tone-${tone}`">{{ status }}</span>
      <span v-if="coverLink" class="cover-link-icon" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 14 15 5M6 5h9v9" />
        </svg>
      </span>
    </component>

    <div class="body">
      <h3 class="title">{{ title }}</h3>
      <p class="meta">
        <span>{{ subtitle }}</span>
        <span v-if="rating" class="rating">★ {{ rating }}</span>
        <span v-else class="rating is-empty">未评分</span>
      </p>
      <p v-if="comment" class="comment">{{ comment }}</p>
      <ul v-if="tags.length" class="tags">
        <li v-for="tag in tags" :key="tag">{{ tag }}</li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
.media-card {
  overflow: hidden;
}

.cover {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background-color: var(--surface-2);
  background-image: radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.3), transparent 55%);
}

.cover-link:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: -3px;
  z-index: 1;
}

.cover-link-icon {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 3;
  display: grid;
  width: 28px;
  height: 28px;
  place-items: center;
  border-radius: 50%;
  color: #fff;
  background: rgba(15, 20, 44, 0.8);
  line-height: 1;
  pointer-events: none;
}

.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.3, 1);
}

.media-card:hover .cover img {
  transform: scale(1.045);
}

.glyph {
  font-family: 'Songti SC', 'STSong', 'SimSun', serif;
  font-size: 4.2rem;
  color: rgba(255, 255, 255, 0.9);
  text-shadow: 0 6px 24px rgba(0, 0, 0, 0.25);
}

.status {
  position: absolute;
  bottom: 10px;
  left: 10px;
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.5;
  backdrop-filter: blur(8px);
}

.tone-active {
  color: #ffffff;
  background: rgba(79, 99, 245, 0.9);
}

.tone-done {
  color: #ffffff;
  background: rgba(15, 157, 88, 0.9);
}

.tone-plan {
  color: #1f2937;
  background: rgba(255, 255, 255, 0.88);
}

.tone-paused {
  color: #ffffff;
  background: rgba(180, 83, 9, 0.9);
}

.body {
  padding: 14px 16px 16px;
}

.title {
  font-size: 1rem;
  letter-spacing: -0.01em;
}

.meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 4px;
  color: var(--text-mute);
  font-size: 0.78rem;
}

.rating {
  color: var(--warn);
  font-weight: 700;
  white-space: nowrap;
}

.rating.is-empty {
  color: var(--text-mute);
  font-weight: 500;
}

.comment {
  display: -webkit-box;
  margin-top: 8px;
  overflow: hidden;
  color: var(--text-soft);
  font-size: 0.84rem;
  line-height: 1.6;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

.tags li {
  padding: 0.12rem 0.5rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  color: var(--text-mute);
  background: var(--surface-2);
  font-size: 0.7rem;
  line-height: 1.6;
}
</style>

<style scoped>
/* Media card visual refresh */
.media-card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  border-color: color-mix(in srgb, var(--border) 92%, transparent);
  border-radius: 22px;
  background: color-mix(in srgb, var(--surface) 92%, transparent);
  box-shadow: var(--shadow-sm), inset 0 1px 0 rgba(255, 255, 255, 0.26);
}

.cover {
  isolation: isolate;
  flex: 0 0 auto;
  border-radius: 21px 21px 0 0;
}

.cover.is-loading::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    110deg,
    transparent 20%,
    color-mix(in srgb, var(--surface) 58%, transparent) 48%,
    transparent 76%
  );
  background-size: 220% 100%;
  animation: cover-shimmer 1.35s ease-in-out infinite;
  pointer-events: none;
}

.cover::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(180deg, transparent 56%, rgba(18, 17, 37, 0.2));
  pointer-events: none;
}

.cover img,
.glyph,
.status {
  position: relative;
  z-index: 2;
}

.cover img {
  opacity: 0.01;
  transition: opacity 0.35s ease, transform 0.45s cubic-bezier(0.2, 0.7, 0.3, 1);
}

.cover img.is-loaded {
  opacity: 1;
}

.status {
  bottom: 12px;
  left: 12px;
  padding: 0.28rem 0.68rem;
  border: 1px solid rgba(255, 255, 255, 0.24);
  box-shadow: 0 6px 14px -8px rgba(0, 0, 0, 0.7);
}

.body {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  padding: 16px 17px 18px;
}

.title {
  display: -webkit-box;
  overflow: hidden;
  font-size: 1.04rem;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.meta {
  margin-top: 6px;
}

.comment {
  margin-top: 10px;
  line-height: 1.65;
}

.tags {
  margin-top: auto;
  padding-top: 12px;
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .anime-art:hover {
    transform: perspective(900px) translateY(-4px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg));
    box-shadow: var(--shadow), 0 4px 24px color-mix(in srgb, var(--stage-blue) 32%, transparent);
  }
  .anime-art:hover .cover-link-icon { background: #643c9e; }
}

@keyframes cover-shimmer {
  from { background-position: 120% 0; }
  to { background-position: -120% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .cover.is-loading::before {
    animation: none;
  }
  .cover img {
    opacity: 1;
    transition: none;
  }
}

.tags li {
  border-color: color-mix(in srgb, var(--accent) 14%, var(--border));
  background: color-mix(in srgb, var(--accent-soft) 68%, var(--surface-2));
}
</style>