<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import profile from '../data/profile.json'
import anime from '../data/anime.json'
import games from '../data/games.json'
import stack from '../data/stack.json'
import { tools } from '../tools/registry'
import MediaCard from '../components/MediaCard.vue'
import SectionHead from '../components/SectionHead.vue'

const topAnime = computed(() => [...anime].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 4))
const topGames = computed(() => [...games].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 4))
const stackNames = [...new Set(stack.groups.flatMap((group) => group.items.map((item) => item.name)))]

const stats = [
  { value: anime.length, label: '部追番记录' },
  { value: games.length, label: '款游戏记录' },
  { value: tools.length, label: '个实用工具' },
  { value: stack.groups.flatMap((group) => group.items).length, label: '项技术在用' }
]
</script>

<template>
  <div class="home">
    <section class="hero">
      <div class="wrap hero-grid">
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
          </div>
          <p class="muted small rise" style="--delay: 230ms">
            最近更新：工具箱 6 个工具全部可用，支持键盘操作
          </p>
        </div>

        <div class="hero-visual rise" style="--delay: 140ms">
          <div class="avatar-halo" aria-hidden="true"></div>
          <img class="avatar" src="/avatar.png" :alt="`${profile.name}的头像`" width="400" height="400" />
          <span class="float-chip chip-1">Vue 3</span>
          <span class="float-chip chip-2">Git</span>
          <span class="float-chip chip-3">Nginx</span>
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
        title="最近在看的番"
        desc="按评分排序的几部，完整列表里有状态筛选和搜索。"
      >
        <template #action>
          <RouterLink class="more" to="/anime">全部追番 →</RouterLink>
        </template>
      </SectionHead>
      <div class="card-grid">
        <MediaCard
          v-for="item in topAnime"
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
        desc="全部在浏览器里运行，数据只存在你自己的 localStorage，不上传服务器。"
      >
        <template #action>
          <RouterLink class="more" to="/tools">进入工具箱 →</RouterLink>
        </template>
      </SectionHead>
      <ul class="tool-strip">
        <li v-for="tool in tools" :key="tool.id">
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
          <p class="eyebrow">STACK</p>
          <h2>这个网站是用什么做的</h2>
          <p class="soft">
            Vue 3 负责组件和状态，Vite 负责构建，Nginx 负责把它送到公网。没有数据库，也没有后端。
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
          <p class="eyebrow">BEHIND THE SITE</p>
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

.avatar {
  position: relative;
  z-index: 1;
  width: min(320px, 74vw);
  height: auto;
  border: 1px solid var(--border);
  border-radius: 30px;
  box-shadow: var(--shadow-lg);
}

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
  top: 6%;
  left: -4%;
}

.chip-2 {
  right: -6%;
  bottom: 18%;
}

.chip-3 {
  bottom: -1%;
  left: 16%;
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

  .avatar {
    width: min(220px, 62vw);
    border-radius: 24px;
  }

  .float-chip {
    display: none;
  }
}
</style>
