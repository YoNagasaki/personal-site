<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  status: { type: String, default: '' },
  rating: { type: [Number, String], default: null },
  comment: { type: String, default: '' },
  tags: { type: Array, default: () => [] },
  accent: { type: String, default: 'linear-gradient(135deg,#4f63f5,#8b5cf6)' },
  cover: { type: String, default: '' }
})

const imageFailed = ref(false)

watch(
  () => props.cover,
  () => {
    imageFailed.value = false
  }
)

const showImage = computed(() => Boolean(props.cover) && !imageFailed.value)
const initial = computed(() => Array.from(props.title)[0] || '?')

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
  <article class="media-card card card-hover">
    <div class="cover" :style="showImage ? undefined : { background: accent }">
      <img
        v-if="showImage"
        :src="cover"
        :alt="`${title} 封面`"
        decoding="async"
        @error="imageFailed = true"
      />
      <span v-else class="glyph" aria-hidden="true">{{ initial }}</span>
      <span v-if="status" class="status" :class="`tone-${tone}`">{{ status }}</span>
    </div>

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
