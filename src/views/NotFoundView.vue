<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="not-found">
    <div class="wrap not-found-inner">
      <p class="code mono">404</p>
      <h1>这个页面不存在</h1>
      <p class="lead">可能是链接输错了，也可能是我还没写完。要不回首页看看？</p>
      <div class="actions">
        <RouterLink class="btn btn-primary" to="/">回到首页</RouterLink>
        <RouterLink class="btn btn-ghost" to="/tools">去工具箱</RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  display: grid;
  place-items: center;
  min-height: 58vh;
  text-align: center;
}

.code {
  font-size: clamp(4rem, 14vw, 8rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.06em;
  background: linear-gradient(120deg, var(--accent), var(--accent-2));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

h1 {
  margin: 8px 0 10px;
  font-size: clamp(1.6rem, 4vw, 2.2rem);
}

.lead {
  margin-inline: auto;
  color: var(--text-soft);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 24px;
}
</style>
