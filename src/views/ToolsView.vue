<script setup>
import { RouterLink } from 'vue-router'
import { tools } from '../tools/registry'
</script>

<template>
  <div class="tools">
    <header class="wrap page-head">
      <p class="eyebrow">TOOLKIT</p>
      <h1>工具箱</h1>
      <p class="lead">
        6 个用得到的小工具，全部在浏览器里运行。没有账号、没有后端，数据只保存在你自己的设备上。
      </p>
    </header>

    <div class="wrap">
      <ul class="tool-list">
        <li v-for="tool in tools" :key="tool.id">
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
        密码生成器使用 <code>crypto.getRandomValues</code> 在本地生成，不会发送到任何服务器。
      </p>
    </div>
  </div>
</template>

<style scoped>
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
