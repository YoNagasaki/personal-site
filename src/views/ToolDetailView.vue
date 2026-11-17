<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { getTool } from '../tools/registry'
import profile from '../data/profile.json'

const route = useRoute()
const tool = computed(() => getTool(route.params.id))

watchEffect(() => {
  if (tool.value) {
    document.title = `${tool.value.name} · 工具箱 · ${profile.name}`
  }
})
</script>

<template>
  <div class="wrap">
    <div class="tool-page">
      <RouterLink class="back-link" to="/tools">← 返回工具箱</RouterLink>

      <template v-if="tool">
        <header class="tool-head">
          <span class="tool-icon" :style="{ background: tool.accent }" aria-hidden="true">{{ tool.icon }}</span>
          <div>
            <h1>{{ tool.name }}</h1>
            <p>{{ tool.desc }}</p>
          </div>
        </header>

        <component :is="tool.component" />

        <p class="hint">
          提示：这个工具完全在浏览器本地运行。清理浏览器数据会同时清掉本地保存的记录。
        </p>
      </template>

      <div v-else class="empty-state">
        <strong>没有找到这个工具</strong>
        <p>链接可能输错了，回工具箱看看有哪些。</p>
        <RouterLink class="btn btn-ghost btn-sm" to="/tools">返回工具箱</RouterLink>
      </div>
    </div>
  </div>
</template>
