<script setup>
import { computed, ref } from 'vue'
import TrackLabel from '../components/TrackLabel.vue'
import { RouterLink } from 'vue-router'
import { tools } from '../tools/registry'
const query = ref('')
const category = ref('全部')
const categories = ['全部','日常','音视频','图片','文件','开发']
const groups = { '日常': ['pomodoro','todo','unit','typing','draw'], '开发':['password','codec','json','timestamp'], '音视频':['ncm-to-mp3','video-audio','audio-format'], '图片':['image-compression','image-format','image-join','color-picker','qr-code'], '文件':['image-pdf','pdf-pages'] }
const visible = computed(() => tools.filter(t => (category.value === '全部' || groups[category.value].includes(t.id)) &&
  [t.name,t.desc,...t.tags].join(' ').toLowerCase().includes(query.value.trim().toLowerCase())))
</script>

<template>
  <div class="tools">
    <header class="wrap page-head">
      <TrackLabel label="TOOLKIT" />
      <h1>工具箱</h1>
      <p class="lead">
        {{ tools.length }} 个实用小工具，全部在浏览器里运行。无需注册，图片和输入内容不会上传。
      </p>
    </header>

    <div class="wrap">
      <div class="browse">
        <div class="seg"><button v-for="c in categories" :key="c" :aria-pressed="category===c" :class="{ 'is-active':category===c }" @click="category=c">{{ c }}</button></div>
        <input class="input" type="search" v-model="query" placeholder="搜索工具…" aria-label="搜索工具" />
      </div>
      <p v-if="!visible.length" class="notice">该分类下未找到匹配的工具。</p>
      <ul class="tool-list">
        <li v-for="tool in visible" :key="tool.id">
          <RouterLink :to="`/tools/${tool.id}`" class="tool-card card card-hover">
            <span class="tool-icon-lg" :style="{ background: tool.accent }" aria-hidden="true">
              {{ tool.icon }}
            </span>
            <div class="tool-card-head">
              <h2>{{ tool.name }}</h2>
              <span class="open" aria-hidden="true">→</span>
            </div>
            <p>{{ tool.desc }}</p>
            <ul class="tool-tags">
              <li v-for="tag in tool.tags" :key="tag" class="tag">{{ tag }}</li>
            </ul>
          </RouterLink>
        </li>
      </ul>

      <p class="notice">
        隐私说明：番茄钟的完成数、待办清单、主题偏好存在 localStorage；
        访问统计通过随机浏览器标识估算访客数，只汇总访问、工具操作和游戏启动次数。
      </p>
    </div>
  </div>
</template>

<style scoped>
.browse { display:flex; align-items:center; flex-wrap:wrap; justify-content:space-between; margin-bottom:20px; gap:12px; }
.browse .input { max-width:340px; }
.browse .seg { border-radius:20px; }
.tool-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 16px;
}

.tool-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 20px;
}

.tool-icon-lg {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-bottom: 14px;
  border-radius: 14px;
  font-size: 1.35rem;
  box-shadow: var(--shadow-sm);
}

.tool-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.tool-card h2 {
  font-size: 1.1rem;
}

.open {
  color: var(--text-mute);
  transition: transform 0.18s ease, color 0.18s ease;
}

.tool-card:hover .open {
  color: var(--accent);
  transform: translateX(3px);
}

.tool-card p {
  margin-top: 8px;
  color: var(--text-soft);
  font-size: 0.86rem;
  line-height: 1.65;
}

.tool-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;
  padding-top: 14px;
}

.notice {
  margin-top: 26px;
}

.notice code {
  padding: 0.1rem 0.35rem;
  border-radius: 6px;
  background: var(--surface);
  font-family: var(--font-mono);
  font-size: 0.85em;
}
</style>
