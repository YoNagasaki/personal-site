<script setup>
import TrackLabel from '../components/TrackLabel.vue'
import { computed, nextTick, ref, watch } from 'vue'
import { animeEntries, recommendationStatus, uncategorizedStatus } from '../data/anime-catalog.js'
import MediaCard from '../components/MediaCard.vue'

const statuses = ['全部', '在看', '看完', '想看', uncategorizedStatus, recommendationStatus]
const pageSize = 24
const activeStatus = ref('全部')
const keyword = ref('')
const currentPage = ref(1)
const resultCount = ref(null)

const counts = computed(() => {
  const result = { 全部: animeEntries.length }
  for (const status of statuses.slice(1)) {
    result[status] = animeEntries.filter((item) => item.status === status).length
  }
  return result
})

const filtered = computed(() => {
  const key = keyword.value.trim().toLowerCase()
  return animeEntries.filter((item) => {
    const byStatus = activeStatus.value === '全部' || item.status === activeStatus.value
    const byKeyword =
      !key ||
      [item.title, item.titleJa, item.comment, ...item.tags].join(' ').toLowerCase().includes(key)
    return byStatus && byKeyword
  })
})

const pageCount = computed(() => Math.ceil(filtered.value.length / pageSize))
const pageStart = computed(() => (currentPage.value - 1) * pageSize)
const visibleItems = computed(() => filtered.value.slice(pageStart.value, pageStart.value + pageSize))

watch([activeStatus, keyword], () => {
  currentPage.value = 1
})

async function goToPage(page) {
  if (page < 1 || page > pageCount.value || page === currentPage.value) return
  currentPage.value = page
  await nextTick()
  resultCount.value?.focus({ preventScroll: true })
  resultCount.value?.scrollIntoView({ behavior: 'instant', block: 'start' })
}

function reset() {
  activeStatus.value = '全部'
  keyword.value = ''
}
</script>

<template>
  <div class="anime">
    <header class="wrap page-head">
      <TrackLabel label="ANIME" />
      <h1>追番记录</h1>
      <p class="lead">
        这里收录了 B 站追番、原有记录和稀饭动漫的轮播推荐。显示的分数来自 B 站用户评分，满分 10 分。
      </p>
    </header>

    <div class="wrap">
      <div class="toolbar">
        <div class="filters" role="group" aria-label="按番剧分类筛选">
          <button
            v-for="status in statuses"
            :key="status"
            type="button"
            :class="{ 'is-active': activeStatus === status }"
            :aria-pressed="activeStatus === status"
            @click="activeStatus = status"
          >
            {{ status }}<span class="count">{{ counts[status] }}</span>
          </button>
        </div>

        <label class="search">
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <input v-model="keyword" type="search" placeholder="搜索番名、标签或短评" aria-label="搜索追番" />
        </label>
      </div>

      <p ref="resultCount" class="result-count" tabindex="-1">
        共 {{ filtered.length }} 部<span v-if="pageCount > 1"> · 第 {{ currentPage }} / {{ pageCount }} 页</span>
      </p>

      <div v-if="filtered.length" class="card-grid">
        <MediaCard
          v-for="(item, index) in visibleItems"
          :style="{ '--order': index % 4 }"
          :key="item.id"
          :title="item.title"
          :subtitle="item.subtitle"
          :status="item.status"
          :rating="item.rating"
          :comment="item.comment"
          :tags="item.tags"
          :accent="item.accent"
          :cover="item.cover"
          :cover-referrer-policy="item.coverReferrerPolicy"
          :cover-link="item.detailUrl"
        />
      </div>

      <div v-else class="empty-state">
        <strong>没有找到符合条件的番</strong>
        <p>换个关键词，或者看看其他分类。</p>
        <button class="btn btn-ghost btn-sm" type="button" @click="reset">清除筛选</button>
      </div>

      <nav v-if="pageCount > 1" class="anime-pagination" aria-label="追番记录分页">
        <button class="btn btn-ghost" type="button" :disabled="currentPage === 1" @click="goToPage(currentPage - 1)">
          上一页
        </button>
        <div class="page-numbers">
          <button
            v-for="page in pageCount"
            :key="page"
            class="btn"
            :class="page === currentPage ? 'btn-primary' : 'btn-ghost'"
            type="button"
            :aria-label="`第 ${page} 页`"
            :aria-current="page === currentPage ? 'page' : undefined"
            @click="goToPage(page)"
          >
            {{ page }}
          </button>
        </div>
        <button class="btn btn-ghost" type="button" :disabled="currentPage === pageCount" @click="goToPage(currentPage + 1)">
          下一页
        </button>
      </nav>
    </div>
  </div>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .card-grid > .media-card { animation: album-in 300ms calc(var(--order) * 45ms) ease-out backwards; }
}
@keyframes album-in { from { opacity: 0; translate: 0 8px; } }

.result-count {
  scroll-margin-top: calc(var(--header-h) + 16px);
}

.anime-pagination,
.page-numbers {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.anime-pagination {
  margin-top: 24px;
}

.anime-pagination .btn {
  min-width: 42px;
  padding: 0.45rem 0.7rem;
}

.anime-pagination .btn:disabled {
  cursor: not-allowed;
  opacity: 0.5;
  transform: none;
}
</style>
