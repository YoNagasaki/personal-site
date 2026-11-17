<script setup>
import { RouterLink } from 'vue-router'
import profile from '../data/profile.json'

const year = new Date().getFullYear()
const links = [
  { to: '/about', label: '关于我' },
  { to: '/anime', label: '追番' },
  { to: '/games', label: '游戏' },
  { to: '/tools', label: '工具箱' },
  { to: '/stack', label: '技术栈' },
  { to: '/about-site', label: '关于本站' }
]
</script>

<template>
  <footer class="site-footer">
    <div class="wrap footer-main">
      <div class="footer-brand">
        <p class="footer-name">{{ profile.name }}<span> · 个人网站</span></p>
        <p class="footer-slogan">{{ profile.slogan }}</p>
        <p v-if="profile.isSample" class="footer-sample">
          当前为示例内容，修改 <code>src/data/profile.json</code> 后这里会自动更新。
        </p>
      </div>

      <nav class="footer-links" aria-label="页脚导航">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to">{{ link.label }}</RouterLink>
      </nav>

      <div class="footer-contact">
        <a :href="`mailto:${profile.email}`">邮箱</a>
        <a :href="profile.github" target="_blank" rel="noopener noreferrer">GitHub</a>
        <RouterLink to="/about-site">关于本站</RouterLink>
      </div>
    </div>

    <div class="wrap footer-bottom">
      <p>© {{ year }} {{ profile.name }} · 课程实践项目</p>
      <p>Vue 3 + Vite 构建 · Nginx 托管</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  border-top: 1px solid var(--border);
  background: color-mix(in srgb, var(--surface) 65%, transparent);
}

.footer-main {
  display: grid;
  grid-template-columns: 1.6fr 0.9fr 0.8fr;
  gap: 28px;
  padding-block: clamp(32px, 5vw, 48px) 26px;
}

.footer-name {
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.footer-name span {
  color: var(--text-mute);
  font-weight: 500;
}

.footer-slogan {
  margin-top: 6px;
  color: var(--text-soft);
  font-size: 0.9rem;
}

.footer-sample {
  margin-top: 12px;
  padding: 0.45rem 0.7rem;
  border-radius: 10px;
  background: var(--warn-soft);
  color: var(--warn);
  font-size: 0.78rem;
  line-height: 1.5;
}

.footer-sample code {
  font-family: var(--font-mono);
  font-size: 0.92em;
}

.footer-links,
.footer-contact {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.88rem;
  color: var(--text-soft);
}

.footer-links a:hover,
.footer-contact a:hover {
  color: var(--accent);
}

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  padding-block: 16px 22px;
  border-top: 1px solid var(--border);
  color: var(--text-mute);
  font-size: 0.78rem;
}

@media (max-width: 760px) {
  .footer-main {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .footer-links {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 14px;
  }

  .footer-contact {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 14px;
  }
}
</style>
