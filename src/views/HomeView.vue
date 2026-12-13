<script setup>
import VisitCard from '../components/VisitCard.vue'
import TrackLabel from '../components/TrackLabel.vue'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import profile from '../data/profile.json'
import { animeEntries, recommendationStatus } from '../data/anime-catalog.js'
import games from '../data/games.json'
import stack from '../data/stack.json'
import { tools } from '../tools/registry'
import MediaCard from '../components/MediaCard.vue'
import SectionHead from '../components/SectionHead.vue'
import BandDecor from '../components/BandDecor.vue'

const featuredAnimeIds = ['frieren', 'bocchi', 'bilibili-45574', 'bilibili-5807', 3441, 3435, 3434, 3403]
const animePreview = featuredAnimeIds
  .map((id) => animeEntries.find((item) => item.id === id))
  .filter(Boolean)
const topGames = computed(() => games.filter((item) => item.featured).sort((a, b) => b.hours - a.hours).slice(0, 4))
const stackNames = [...new Set(stack.groups.flatMap((group) => group.items.map((item) => item.name)))]

const stats = [
  { value: animeEntries.length, label: '部番剧' },
  { value: games.length, label: '款游戏记录' },
  { value: tools.length, label: '个实用工具' },
  { value: stack.groups.flatMap((group) => group.items).length, label: '项技术在用' }
]

const homeRef = ref(null)
let revealObserver = null

onMounted(() => {
  const root = homeRef.value
  if (!root || typeof IntersectionObserver === 'undefined') return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  const targets = Array.from(root.querySelectorAll(':scope > section.section'))
  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed')
          revealObserver?.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
  )
  for (const el of targets) {
    if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
      el.classList.add('reveal-section')
      revealObserver.observe(el)
    }
  }
})

onBeforeUnmount(() => {
  revealObserver?.disconnect()
})
</script>

<template>
  <div ref="homeRef" class="home">
    <section class="hero">
      <div class="wrap hero-grid">
        <BandDecor kind="bass" class="hero-band-bass" />
        <div class="hero-copy">
          <p class="hero-badge rise">
            <span class="dot" aria-hidden="true"></span>
            {{ profile.grade }} · {{ profile.major }}
          </p>
          <h1 class="rise" style="--delay: 60ms">
            你好，我是<br />
            <span class="grad">{{ profile.name }}</span>
          </h1>
          <p class="hero-lead rise" style="--delay: 120ms">{{ profile.intro }}</p>
          <div class="hero-actions rise" style="--delay: 180ms">
            <RouterLink class="btn btn-primary" to="/tools">
              看看我做的工具 <span aria-hidden="true">→</span>
            </RouterLink>
            <RouterLink class="btn btn-ghost" to="/about">关于我</RouterLink>
            <a
              class="hero-social-link hero-social-link--steam"
              href="https://steamcommunity.com/profiles/76561199369015313/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 Steam 个人主页（新窗口）"
              title="Steam 个人主页"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="16.4" cy="7.6" r="5.1" fill="none" stroke="currentColor" stroke-width="1.8" />
                <circle cx="16.4" cy="7.6" r="2.1" fill="currentColor" />
                <path d="m9.1 14.6 3.8-4.1M8.2 16.2l4.2-1.8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2" />
                <circle cx="6.5" cy="17.1" r="3.1" fill="none" stroke="currentColor" stroke-width="1.8" />
                <circle cx="6.5" cy="17.1" r="1.1" fill="currentColor" />
              </svg>
            </a>
            <a
              class="hero-social-link hero-social-link--netease"
              href="https://music.163.com/#/user/home?id=3369979762"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开网易云音乐个人主页（新窗口）"
              title="网易云音乐个人主页"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5.2 15.8a4.1 4.1 0 0 1 1.1-8.1 6.1 6.1 0 0 1 11.6 1.1 3.7 3.7 0 0 1 .2 7.4H12" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" />
                <path d="M12 11.2v6.4a2.1 2.1 0 1 1-1.5-2v-5.7l6-1.3v6.6a2.1 2.1 0 1 1-1.5-2V9.9L12 10.5" fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2" />
              </svg>
            </a>
            <a
              class="hero-social-link hero-social-link--bilibili"
              href="https://space.bilibili.com/264364965"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开哔哩哔哩个人主页（新窗口）"
              title="哔哩哔哩个人主页"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 4.5 5.7 2.7M16 4.5l2.3-1.8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8" />
                <path d="M5.4 6h13.2A2.4 2.4 0 0 1 21 8.4v8.2a2.4 2.4 0 0 1-2.4 2.4H5.4A2.4 2.4 0 0 1 3 16.6V8.4A2.4 2.4 0 0 1 5.4 6Z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.8" />
                <path d="m10 10 4.5 2.5-4.5 2.5z" fill="currentColor" />
              </svg>
            </a>
          </div>
          <VisitCard />
        </div>

        <div class="hero-visual rise" style="--delay: 140ms">
          <div class="avatar-halo" aria-hidden="true"></div>
          <figure class="polaroid">
            <img class="avatar" src="/avatar.png" :alt="`${profile.name}的头像`" width="400" height="400" />
            <figcaption aria-hidden="true">
              <span>{{ profile.name }}</span>
              <BandDecor kind="pick" />
            </figcaption>
          </figure>
          <span class="float-chip chip-1">Vue 3</span>
          <span class="float-chip chip-2">Git</span>
          <span class="float-chip chip-3">Nginx</span>
          <span class="float-chip chip-4" aria-hidden="true">
            <BandDecor kind="bass" class="chip-bass-icon" />
          </span>
        </div>
      </div>
    </section>

    <section class="wrap">
      <ul class="stats">
        <li v-for="item in stats" :key="item.label" class="stat">
          <strong>{{ item.value }}</strong>
          <span>{{ item.label }}</span>
        </li>
      </ul>
    </section>

    <section class="wrap section">
      <SectionHead
        eyebrow="ANIME"
        title="追番记录"
        desc="这里有我的追番精选，也有稀饭动漫的轮播推荐。点击封面可查看番剧详情。"
      >
        <template #action>
          <RouterLink class="more" to="/anime">全部追番 →</RouterLink>
        </template>
      </SectionHead>
      <div class="card-grid">
        <MediaCard
          v-for="item in animePreview"
          :key="item.id"
          :title="item.title"
          :subtitle="item.subtitle"
          :status="item.status === recommendationStatus ? undefined : item.status"
          :rating="item.status === recommendationStatus ? 9.8 : item.rating"
          :comment="item.comment"
          :tags="item.tags"
          :accent="item.accent"
          :cover="item.cover"
          :cover-referrer-policy="item.coverReferrerPolicy"
          :cover-link="item.detailUrl"
        />
      </div>
    </section>

    <section class="wrap section">
      <SectionHead eyebrow="GAMES" title="最近在玩的游戏" desc="玩过的不多，但每一款都花了不少时间。">
        <template #action>
          <RouterLink class="more" to="/games">全部游戏 →</RouterLink>
        </template>
      </SectionHead>
      <div class="card-grid">
        <MediaCard
          v-for="item in topGames"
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
    </section>

    <section class="wrap section">
      <SectionHead
        eyebrow="TOOLKIT"
        title="几个自己写的小工具"
        desc="文件和输入内容不会上传。进入工具箱可搜索全部工具。"
      >
        <template #action>
          <RouterLink class="more" to="/tools">进入工具箱 →</RouterLink>
        </template>
      </SectionHead>
      <ul class="tool-strip">
        <li v-for="tool in tools.slice(0, 9)" :key="tool.id">
          <RouterLink :to="`/tools/${tool.id}`" class="tool-strip-item card card-hover">
            <span class="tool-strip-icon" :style="{ background: tool.accent }" aria-hidden="true">
              {{ tool.icon }}
            </span>
            <span class="tool-strip-text">
              <strong>{{ tool.name }}</strong>
              <small>{{ tool.short }}</small>
            </span>
            <span class="arrow" aria-hidden="true">→</span>
          </RouterLink>
        </li>
      </ul>
    </section>

    <section class="wrap section">
      <div class="stack-panel panel">
        <div class="stack-copy">
          <TrackLabel label="STACK" />
          <h2>这个网站是用什么做的</h2>
          <p class="soft">
            Vue 3 负责组件和状态，Vite 负责构建，Nginx 负责把它送到公网。访问统计由 Python 和 SQLite 提供。
          </p>
        </div>
        <ul class="stack-cloud">
          <li v-for="name in stackNames" :key="name" class="tag">{{ name }}</li>
        </ul>
        <RouterLink class="btn btn-ghost btn-sm" to="/stack">看完整技术栈</RouterLink>
      </div>
    </section>

    <section class="wrap section">
      <div class="cta">
        <div>
          <TrackLabel label="BEHIND THE SITE" />
          <h2>想看看它是怎么做出来的？</h2>
          <p class="soft">从第一行代码到 Nginx 上线，过程都记录在「关于本站」和仓库文档里。</p>
        </div>
        <RouterLink class="btn btn-primary" to="/about-site">关于本站 →</RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  padding-block: clamp(44px, 7vw, 84px) clamp(20px, 3vw, 32px);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(280px, 0.85fr);
  gap: clamp(24px, 5vw, 60px);
  align-items: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.38rem 0.8rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  color: var(--text-soft);
  font-size: 0.8rem;
  font-weight: 600;
}

.hero-badge .dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ok);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--ok) 18%, transparent);
}

.hero h1 {
  margin: 0.7rem 0 1.05rem;
  font-size: clamp(2.35rem, 5.4vw, 3.9rem);
  line-height: 1.1;
  letter-spacing: -0.035em;
}

.grad {
  background: linear-gradient(120deg, var(--accent), var(--accent-2) 58%, #f472b6);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-lead {
  max-width: 46ch;
  color: var(--text-soft);
  font-size: clamp(1rem, 1.6vw, 1.1rem);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 26px;
}

.hero-visual {
  position: relative;
  display: grid;
  place-items: center;
}

.avatar { width: 100%; height: auto; border-radius: 3px; }

.avatar-halo {
  position: absolute;
  inset: 4%;
  border-radius: 50%;
  background: conic-gradient(from 0deg, var(--accent), var(--accent-2), #f472b6, var(--accent));
  filter: blur(46px);
  opacity: 0.32;
}

.float-chip {
  position: absolute;
  z-index: 2;
  padding: 0.38rem 0.72rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
  box-shadow: var(--shadow);
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 700;
}

.chip-1 {
  top: 9%;
  left: -4%;
}

.chip-2 {
  right: -6%;
  bottom: 18%;
}

.chip-3 {
  bottom: 14%;
  left: 1%;
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-top: clamp(16px, 3vw, 28px);
}

.stat {
  padding: 16px 18px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}

.stat strong {
  display: block;
  font-size: clamp(1.45rem, 2.8vw, 1.9rem);
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}

.stat span {
  color: var(--text-mute);
  font-size: 0.8rem;
}

.tool-strip {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 12px;
}

.tool-strip-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
}

.tool-strip-icon {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 42px;
  height: 42px;
  border-radius: 13px;
  font-size: 1.2rem;
}

.tool-strip-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.35;
}

.tool-strip-text strong {
  font-size: 0.92rem;
}

.tool-strip-text small {
  overflow: hidden;
  color: var(--text-mute);
  font-size: 0.76rem;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.arrow {
  margin-left: auto;
  color: var(--text-mute);
  transition: transform 0.18s ease, color 0.18s ease;
}

.tool-strip-item:hover .arrow {
  color: var(--accent);
  transform: translateX(3px);
}

.stack-panel {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr) auto;
  gap: 24px;
  align-items: center;
}

.stack-panel h2 {
  margin: 0.3rem 0 0.4rem;
  font-size: clamp(1.35rem, 2.4vw, 1.75rem);
}

.stack-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
  padding: clamp(24px, 4vw, 38px);
  border: 1px solid color-mix(in srgb, var(--accent) 30%, var(--border));
  border-radius: var(--radius-lg);
  background:
    radial-gradient(38rem 20rem at 0% 0%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 60%),
    var(--surface);
  box-shadow: var(--shadow);
}

.cta h2 {
  margin: 0.3rem 0 0.4rem;
  font-size: clamp(1.35rem, 2.6vw, 1.8rem);
}

@media (max-width: 900px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }

  .hero-visual {
    order: -1;
    max-width: 320px;
    margin-inline: auto;
  }

  .stack-panel {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hero {
    padding-top: 26px;
  }

  .float-chip:not(.chip-4) {
    display: none;
  }
}
</style>

<style scoped>
/* Home visual refresh */
.hero {
  padding-block: clamp(34px, 5vw, 68px) 28px;
}

.hero-grid {
  position: relative;
  isolation: isolate;
  min-height: 500px;
  overflow: hidden;
  padding: clamp(34px, 6vw, 72px) clamp(24px, 6vw, 76px);
  border: 1px solid color-mix(in srgb, var(--accent) 20%, var(--border));
  border-radius: 34px;
  background:
    radial-gradient(32rem 24rem at 92% 12%, color-mix(in srgb, var(--accent-2) 18%, transparent), transparent 70%),
    radial-gradient(26rem 22rem at 3% 100%, color-mix(in srgb, #f47b9a 13%, transparent), transparent 72%),
    color-mix(in srgb, var(--surface) 88%, transparent);
  box-shadow: var(--shadow-lg);
  backdrop-filter: blur(24px);
}

.hero-grid::before,
.hero-grid::after {
  content: '';
  position: absolute;
  pointer-events: none;
}

.hero-grid::before {
  inset: 20px;
  z-index: -1;
  border: 1px dashed color-mix(in srgb, var(--accent) 18%, transparent);
  border-radius: 26px;
  opacity: 0.7;
}

.hero-grid::after {
  top: -120px;
  right: -90px;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  filter: blur(4px);
}

.hero-copy,
.hero-visual {
  position: relative;
  z-index: 1;
}

.hero-badge {
  border-color: color-mix(in srgb, var(--accent) 24%, var(--border));
  background: color-mix(in srgb, var(--surface) 76%, transparent);
  backdrop-filter: blur(12px);
}

.hero h1 {
  margin-top: 0.9rem;
  font-size: clamp(2.85rem, 6.5vw, 5.25rem);
  letter-spacing: -0.06em;
}

.hero-lead {
  max-width: 49ch;
  font-size: clamp(1.02rem, 1.8vw, 1.16rem);
  line-height: 1.85;
}

.hero-actions {
  margin-top: 30px;
}

.hero-visual {
  min-height: 360px;
}

.hero-visual::before {
  content: '';
  position: absolute;
  width: min(350px, 80vw);
  aspect-ratio: 1;
  border: 1px dashed color-mix(in srgb, var(--accent-2) 44%, transparent);
  border-radius: 42% 58% 55% 45%;
  transform: rotate(13deg);
  opacity: 0.75;
}

.avatar-halo {
  inset: 8%;
  filter: blur(42px);
  opacity: 0.52;
}

.polaroid {
  position: relative;
  z-index: 1;
  width: min(330px, 100%);
  padding: 12px 12px 0;
  border-radius: 7px;
  background: #fffaf5;
  box-shadow: 0 24px 48px -18px #37236470, 0 2px 5px #382d4b21;
  transform: rotate(4deg);
  transition: transform 350ms ease;
}
.polaroid::before {
  content: '';
  position: absolute;
  left: 8%;
  top: -9px;
  width: 36%;
  height: 29px;
  transform: rotate(-13deg);
  background: repeating-linear-gradient(45deg, #ff9fbec9 0 7px, #ffccdec9 7px 14px);
  box-shadow: 0 1px 2px #41204e20;
}
.polaroid figcaption {
  position: relative;
  text-align: center;
  color: #553752;
  font: italic 700 1.45rem/2.15 'Segoe Script', 'Bradley Hand', cursive;
}
.polaroid figcaption svg {
  position: absolute;
  right: 3%;
  top: 4%;
  width: 42px;
  color: #ce4166;
  transform: rotate(-18deg);
}
.hero-visual:hover .polaroid { transform: rotate(0) translateY(-4px); }

.float-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 0.48rem 0.8rem;
  border-color: color-mix(in srgb, var(--accent) 22%, var(--border));
  background: color-mix(in srgb, var(--surface) 82%, transparent);
  backdrop-filter: blur(14px);
}

.float-chip::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 15%, transparent);
}

.chip-2::before {
  background: var(--accent-2);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent-2) 15%, transparent);
}

.chip-3::before {
  background: #f47b9a;
  box-shadow: 0 0 0 4px color-mix(in srgb, #f47b9a 15%, transparent);
}

.chip-1 {
  animation: chip-float 5.2s ease-in-out infinite;
}

.chip-2 {
  animation: chip-float 5.8s 0.9s ease-in-out infinite;
}

.chip-3 {
  animation: chip-float 5.5s 1.8s ease-in-out infinite;
}

.chip-4 {
  bottom: 0;
  left: -2%;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  color: #e64980;
  border-color: color-mix(in srgb, #f47b9a 34%, var(--border));
  background: color-mix(in srgb, #fff0f5 76%, var(--surface));
  animation: chip-float 6.2s 0.4s ease-in-out infinite;
}

:global([data-theme='dark']) .chip-4 {
  color: #ff9ec4;
  background: color-mix(in srgb, #3a1d32 68%, var(--surface));
}

.chip-4::before {
  display: none;
}

.chip-bass-icon {
  width: 22px;
  height: 22px;
  flex: 0 0 auto;
}

.hero-actions + .muted { margin-top: 14px; }

.hero-band-bass {
  position: absolute;
  right: 14px;
  bottom: -14px;
  z-index: 0;
  width: clamp(112px, 14vw, 156px);
  color: #f47b9a;
  opacity: 0.16;
  transform: rotate(10deg);
  pointer-events: none;
}

:deep(.reveal-section),
.reveal-section {
  opacity: 0;
  transform: translateY(22px);
  transition: opacity 0.6s cubic-bezier(0.2, 0.7, 0.2, 1), transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.reveal-section.is-revealed {
  opacity: 1;
  transform: translateY(0);
}

@keyframes chip-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

@media (prefers-reduced-motion: reduce) {
  .chip-1,
  .chip-2,
  .chip-3,
  .chip-4 {
    animation: none;
  }
  .reveal-section {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

.stats {
  gap: 16px;
  margin-top: clamp(18px, 3vw, 30px);
}

.stat {
  position: relative;
  overflow: hidden;
  padding: 20px 21px;
  border-color: var(--border);
  border-radius: 18px;
  background: linear-gradient(145deg, color-mix(in srgb, var(--surface) 92%, transparent), color-mix(in srgb, var(--surface-2) 76%, transparent));
  box-shadow: var(--shadow-sm);
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

.stat::after {
  content: '';
  position: absolute;
  top: -28px;
  right: -26px;
  width: 86px;
  height: 86px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 13%, transparent);
}

.stat:hover {
  transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--accent) 30%, var(--border));
  box-shadow: var(--shadow);
}

.stat strong,
.stat span {
  position: relative;
  z-index: 1;
}

.stat strong {
  font-size: clamp(1.6rem, 3vw, 2.15rem);
}

.tool-strip {
  gap: 14px;
}

.tool-strip-item {
  min-height: 72px;
  padding: 14px 16px;
  border-radius: 17px;
}

.tool-strip-icon {
  box-shadow: 0 9px 18px -10px rgba(34, 32, 82, 0.5);
}

.stack-panel {
  position: relative;
  overflow: hidden;
  border-color: color-mix(in srgb, var(--accent) 18%, var(--border));
  background:
    radial-gradient(24rem 18rem at 0% 0%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 72%),
    color-mix(in srgb, var(--surface) 90%, transparent);
}

.stack-panel::after {
  content: '</>';
  position: absolute;
  right: 22px;
  top: 16px;
  color: color-mix(in srgb, var(--accent) 15%, transparent);
  font-family: var(--font-mono);
  font-size: 4.5rem;
  font-weight: 800;
  line-height: 1;
  pointer-events: none;
}

.stack-copy,
.stack-cloud,
.stack-panel > .btn {
  position: relative;
  z-index: 1;
}

.cta {
  position: relative;
  overflow: hidden;
  border-color: color-mix(in srgb, var(--accent) 32%, var(--border));
  background:
    radial-gradient(28rem 17rem at 100% 0%, color-mix(in srgb, #f47b9a 16%, transparent), transparent 70%),
    radial-gradient(30rem 20rem at 0% 100%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 70%),
    color-mix(in srgb, var(--surface) 90%, transparent);
}

.cta::after {
  content: '✦';
  position: absolute;
  right: 7%;
  bottom: -12px;
  color: color-mix(in srgb, var(--accent-2) 25%, transparent);
  font-size: 6rem;
  line-height: 1;
  transform: rotate(18deg);
  pointer-events: none;
}

.cta > * {
  position: relative;
  z-index: 1;
}

@media (max-width: 900px) {
  .hero-grid {
    min-height: 0;
    padding: 34px 28px 42px;
  }
}

@media (max-width: 640px) {
  .hero-grid {
    padding: 26px 20px 32px;
    border-radius: 26px;
  }

  .hero-grid::before {
    inset: 12px;
    border-radius: 19px;
  }

  .hero h1 {
    font-size: clamp(2.55rem, 14vw, 4.2rem);
  }

  .hero-visual {
    min-height: 280px;
  }

  .polaroid {
    width: min(235px, 63vw);
    padding: 8px 8px 0;
  }

  .stats {
    gap: 10px;
  }

  .stat {
    padding: 16px;
  }

  .stack-panel::after {
    right: 12px;
    top: 8px;
    font-size: 3rem;
  }
}
</style>

<style scoped>
.hero-social-link {
  display: inline-grid;
  place-items: center;
  flex: 0 0 42px;
  width: 42px;
  height: 42px;
  border: 1px solid color-mix(in srgb, var(--accent) 16%, var(--border));
  border-radius: 50%;
  color: var(--text-soft);
  background: color-mix(in srgb, var(--surface) 82%, transparent);
  box-shadow: var(--shadow-sm);
  transition: transform 0.2s ease, color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.hero-social-link svg {
  width: 21px;
  height: 21px;
}

.hero-social-link--netease {
  color: #e84c68;
  background: color-mix(in srgb, #ffe5eb 72%, var(--surface));
}

.hero-social-link:hover {
  transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--accent) 42%, var(--border));
  color: var(--accent);
  box-shadow: var(--shadow);
}

.hero-social-link--bilibili {
  color: #f05b82;
  background: color-mix(in srgb, #ffe7ef 76%, var(--surface));
}

.hero-social-link--bilibili:hover {
  color: #e64473;
  border-color: color-mix(in srgb, #f05b82 48%, var(--border));
}

.hero-social-link--netease:hover {
  color: #d62e51;
  border-color: color-mix(in srgb, #e84c68 48%, var(--border));
}

.hero-social-link:focus-visible {
  outline: 3px solid color-mix(in srgb, var(--accent) 42%, transparent);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .hero-social-link {
    transition: none;
  }
}
</style>
