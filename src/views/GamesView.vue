<script setup>
import TrackLabel from '../components/TrackLabel.vue'
import { computed, ref } from 'vue'
import games from '../data/games.json'
import MediaCard from '../components/MediaCard.vue'

const statuses = ['全部', '在玩', '已通关', '搁置']
const activeStatus = ref('全部')
const keyword = ref('')

const totalHours = computed(() => games.reduce((sum, item) => sum + item.hours, 0))

const counts = computed(() => {
  const result = { 全部: games.length }
  for (const status of statuses.slice(1)) {
    result[status] = games.filter((item) => item.status === status).length
  }
  return result
})

const filtered = computed(() => {
  const key = keyword.value.trim().toLowerCase()
  return games.filter((item) => {
    const byStatus = activeStatus.value === '全部' || item.status === activeStatus.value
    const byKeyword =
      !key ||
      [item.title, item.platform, item.comment, ...item.tags].join(' ').toLowerCase().includes(key)
    return byStatus && byKeyword
  })
})

function reset() {
  activeStatus.value = '全部'
  keyword.value = ''
}
</script>

<template>
  <div class="games">
    <header class="wrap page-head">
      <TrackLabel label="GAMES" />
      <h1>游戏记录</h1>
      <p class="lead">
        不算硬核玩家，但喜欢的游戏会反复玩。时长是平台估算的，不一定准。
      </p>
      <p class="editorial-note">
        Steam 库新条目的评分、标签与短评是按时长和类型整理的初稿；0 小时条目与工具类暂不评分，之后可以按实际体验修改。
      </p>
    </header>

    <div class="wrap">
      <div class="toolbar">
        <div class="filters" role="group" aria-label="按游戏状态筛选">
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
          <input v-model="keyword" type="search" placeholder="搜索游戏、平台或标签" aria-label="搜索游戏" />
        </label>
      </div>

      <p class="result-count">
        共 {{ filtered.length }} 款 · 记录总时长约 {{ totalHours }} 小时
      </p>

      <div v-if="filtered.length" class="card-grid">
        <MediaCard
          v-for="item in filtered"
          :key="item.id"
          :title="item.title"
          :subtitle="`${item.platform} · ${item.hours} 小时`"
          :status="item.status"
          :rating="item.rating"
          :comment="item.comment"
          :tags="item.tags"
          :accent="item.accent"
          :cover="item.cover"
        />
      </div>

      <div v-else class="empty-state">
        <strong>没有找到符合条件的游戏</strong>
        <p>换个关键词，或者看看其他状态。</p>
        <button class="btn btn-ghost btn-sm" type="button" @click="reset">清除筛选</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.editorial-note {
  max-width: 68ch;
  margin-top: 0.8rem;
  color: var(--text-mute);
  font-size: 0.82rem;
  line-height: 1.6;
}
</style>