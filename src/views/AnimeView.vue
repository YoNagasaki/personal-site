<script setup>
import { computed, ref } from 'vue'
import anime from '../data/anime.json'
import MediaCard from '../components/MediaCard.vue'

const statuses = ['全部', '在看', '看完', '想看']
const activeStatus = ref('全部')
const keyword = ref('')

const counts = computed(() => {
  const result = { 全部: anime.length }
  for (const status of statuses.slice(1)) {
    result[status] = anime.filter((item) => item.status === status).length
  }
  return result
})

const filtered = computed(() => {
  const key = keyword.value.trim().toLowerCase()
  return anime.filter((item) => {
    const byStatus = activeStatus.value === '全部' || item.status === activeStatus.value
    const byKeyword =
      !key ||
      [item.title, item.titleJa, item.comment, ...item.tags].join(' ').toLowerCase().includes(key)
    return byStatus && byKeyword
  })
})

function reset() {
  activeStatus.value = '全部'
  keyword.value = ''
}
</script>

<template>
  <div class="anime">
    <header class="wrap page-head">
      <p class="eyebrow">ANIME</p>
      <h1>追番记录</h1>
      <p class="lead">
        看过的、在看的、想看的都在这里。评分是主观的，短评是看完当下写的，过段时间可能会变。
      </p>
    </header>

    <div class="wrap">
      <div class="toolbar">
        <div class="filters" role="group" aria-label="按观看状态筛选">
          <button
            v-for="status in statuses"
            :key="status"
            type="button"
            :class="{ 'is-active': activeStatus === status }"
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

      <p class="result-count">共 {{ filtered.length }} 部</p>

      <div v-if="filtered.length" class="card-grid">
        <MediaCard
          v-for="item in filtered"
          :key="item.id"
          :title="item.title"
          :subtitle="`${item.year} 年`"
          :status="item.status"
          :rating="item.rating"
          :comment="item.comment"
          :tags="item.tags"
          :accent="item.accent"
          :cover="item.cover"
        />
      </div>

      <div v-else class="empty-state">
        <strong>没有找到符合条件的番</strong>
        <p>换个关键词，或者看看其他状态。</p>
        <button class="btn btn-ghost btn-sm" type="button" @click="reset">清除筛选</button>
      </div>
    </div>
  </div>
</template>
