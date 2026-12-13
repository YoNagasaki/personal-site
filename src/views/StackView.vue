<script setup>
import TrackLabel from '../components/TrackLabel.vue'
import { RouterLink } from 'vue-router'
import stack from '../data/stack.json'
import SectionHead from '../components/SectionHead.vue'

const levelClass = {
  核心: 'level-core',
  在用: 'level-use',
  在学: 'level-learn',
  了解: 'level-plan'
}
</script>

<template>
  <div class="stack">
    <header class="wrap page-head">
      <TrackLabel label="STACK" />
      <h1>技术栈</h1>
      <p class="lead">
        这里不是“听说过什么”的清单，而是这个网站真正用到的东西。每一项都写了我在哪用它，以及为什么选它。
      </p>
    </header>

    <div class="wrap">
      <section v-for="group in stack.groups" :key="group.id" class="stack-group">
        <SectionHead :eyebrow="group.id.toUpperCase()" :title="group.name" :desc="group.desc" />
        <ul class="stack-grid">
          <li v-for="item in group.items" :key="item.name" class="stack-card card">
            <div class="stack-top">
              <h3>{{ item.name }}</h3>
              <span class="level" :class="levelClass[item.level] || 'level-plan'">{{ item.level }}</span>
            </div>
            <p>{{ item.role }}</p>
            <a
              v-if="item.link"
              class="doc-link"
              :href="item.link"
              target="_blank"
              rel="noopener noreferrer"
            >
              官方文档 ↗
            </a>
          </li>
        </ul>
      </section>

      <section class="section">
        <SectionHead eyebrow="ROADMAP" title="接下来想学什么" desc="写下来，免得总是“下次一定”。" />
        <ol class="roadmap">
          <li v-for="item in stack.roadmap" :key="item.title" class="roadmap-item panel">
            <span class="roadmap-status">{{ item.status }}</span>
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.detail }}</p>
            </div>
          </li>
        </ol>
      </section>

      <div class="stack-cta">
        <p>想看我具体是怎么用这些工具把这个站做出来的？</p>
        <RouterLink class="btn btn-primary btn-sm" to="/about-site">关于本站 →</RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stack-group + .stack-group {
  margin-top: clamp(28px, 4vw, 44px);
}

.stack-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 14px;
}

.stack-card {
  display: flex;
  flex-direction: column;
  padding: 18px;
}

.stack-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.stack-top h3 {
  font-size: 1rem;
}

.level {
  padding: 0.16rem 0.5rem;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  white-space: nowrap;
}

.level-core {
  color: var(--accent);
  background: var(--accent-soft);
}

.level-use {
  color: var(--ok);
  background: var(--ok-soft);
}

.level-learn {
  color: var(--warn);
  background: var(--warn-soft);
}

.level-plan {
  color: var(--text-mute);
  background: var(--surface-2);
}

.stack-card p {
  margin-top: 8px;
  color: var(--text-soft);
  font-size: 0.84rem;
  line-height: 1.65;
}

.doc-link {
  margin-top: auto;
  padding-top: 12px;
  color: var(--accent);
  font-size: 0.8rem;
  font-weight: 600;
}

.doc-link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.roadmap {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 14px;
}

.roadmap-item {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.roadmap-status {
  flex: 0 0 auto;
  padding: 0.16rem 0.5rem;
  border-radius: 999px;
  background: var(--surface-2);
  color: var(--text-mute);
  font-size: 0.7rem;
  font-weight: 700;
}

.roadmap-item h3 {
  font-size: 0.95rem;
}

.roadmap-item p {
  margin-top: 4px;
  color: var(--text-soft);
  font-size: 0.83rem;
  line-height: 1.6;
}

.stack-cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 10px;
  padding: 18px 22px;
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius);
  color: var(--text-soft);
  font-size: 0.9rem;
}
</style>
