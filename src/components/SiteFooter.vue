<script setup>
import { counters } from '../composables/counters'
import site from '../data/site.json'
import { RouterLink } from 'vue-router'
import profile from '../data/profile.json'
import BandDecor from './BandDecor.vue'

// 按首版发布日（北京时间）计算；与访问计数的启用时间无关。
const launch = new Date(`${site.site.launchDate}T00:00:00+08:00`)
const days = Math.max(0, Math.floor((Date.now() - launch.getTime()) / 86400000))
const year = new Date().getFullYear()
const links = [
  { to: '/about', label: '关于我' },
  { to: '/anime', label: '追番' },
  { to: '/games', label: '游戏库' },
  { to: '/arcade', label: '游乐场' },
  { to: '/tools', label: '工具箱' },
  { to: '/stack', label: '技术栈' },
  { to: '/about-site', label: '关于本站' }
]
</script>

<template>
  <footer class="site-footer">
    <span class="footer-glow-line" aria-hidden="true"></span>
    <BandDecor kind="bass" class="footer-band-bass" />
    <div class="wrap footer-main">
      <div class="footer-brand">
        <p class="footer-name">{{ profile.name }}<span> · 个人网站</span></p>
        <p class="footer-slogan">この幸せを心置きなく愛してもいいのだろうか。</p>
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

    <div class="wrap totals">
      <span>👁 总访问 {{ counters?.[0].pv ?? '—' }}</span><span>👥 总访客 {{ counters?.[0].uv ?? '—' }}</span>
      <span title="近 5 分钟活跃的浏览器数">🟢 当前在线 {{ counters?.online ?? '—' }}</span><span>📅 已运行 {{ days }} 天</span>
    </div>
    <div class="wrap footer-bottom">
      <p>© {{ year }} {{ profile.name }} · 课程实践项目</p>
      <p>Vue 3 + Vite 构建 · Nginx 托管</p>
    </div>
  </footer>
</template>

<style scoped>
.totals { display:flex; gap:10px 24px; flex-wrap:wrap; padding-bottom:18px; color:var(--text-soft); font-size:.85rem; font-variant-numeric:tabular-nums; }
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

<style scoped>
.totals { display:flex; gap:10px 24px; flex-wrap:wrap; padding-bottom:18px; color:var(--text-soft); font-size:.85rem; font-variant-numeric:tabular-nums; }
/* Footer visual refresh */
.site-footer {
  position: relative;
  overflow: hidden;
  border-top: 1px solid color-mix(in srgb, var(--accent) 16%, var(--border));
  background:
    radial-gradient(28rem 18rem at 0% 0%, color-mix(in srgb, var(--accent) 10%, transparent), transparent 70%),
    color-mix(in srgb, var(--surface) 72%, transparent);
  backdrop-filter: blur(18px);
}

.site-footer::before {
  content: '';
  position: absolute;
  top: 0;
  right: 9%;
  width: 160px;
  height: 160px;
  border: 1px dashed color-mix(in srgb, var(--accent-2) 24%, transparent);
  border-radius: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}

.footer-main,
.footer-bottom {
  position: relative;
  z-index: 1;
}

.footer-main {
  gap: 34px;
  padding-block: clamp(42px, 6vw, 62px) 30px;
}

.footer-name {
  font-size: 1.12rem;
}

.footer-slogan {
  margin-top: 8px;
  font-size: 0.94rem;
}

.footer-links,
.footer-contact {
  gap: 10px;
}

.footer-links a,
.footer-contact a {
  transition: color 0.18s ease, transform 0.18s ease;
}

.footer-links a:hover,
.footer-contact a:hover {
  transform: translateX(3px);
}

.footer-glow-line {
  position: absolute;
  top: 0;
  left: 50%;
  width: min(520px, 78%);
  height: 2px;
  transform: translateX(-50%);
  background: linear-gradient(90deg, transparent, var(--accent) 26%, var(--accent-2) 52%, #f47b9a 76%, transparent);
  opacity: 0.85;
  pointer-events: none;
}

.footer-band-bass {
  position: absolute;
  right: max(18px, 6vw);
  top: 10px;
  z-index: 0;
  width: 96px;
  color: #f47b9a;
  opacity: 0.18;
  transform: rotate(8deg);
  pointer-events: none;
}

.footer-bottom {
  padding-block: 18px 24px;
}

@media (max-width: 760px) {
  .site-footer::before {
    right: -20px;
  }

  .footer-main {
    padding-top: 36px;
  }
}
</style>