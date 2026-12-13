<script setup>
import TrackLabel from '../components/TrackLabel.vue'
import { RouterLink } from 'vue-router'
import profile from '../data/profile.json'
import SectionHead from '../components/SectionHead.vue'

const facts = [
  { label: '专业', value: profile.major },
  { label: '年级', value: profile.grade },
  { label: '坐标', value: profile.location },
  { label: '邮箱', value: profile.email }
]
</script>

<template>
  <div class="about">
    <header class="wrap page-head">
      <TrackLabel label="ABOUT ME" />
      <h1>关于我</h1>
      <p class="lead">{{ profile.slogan }}</p>
    </header>

    <section class="wrap about-grid">
      <aside class="profile-card panel">
        <img class="avatar" src="/avatar.png" :alt="`${profile.name}的头像`" width="400" height="400" />
        <h2>{{ profile.name }}</h2>
        <p class="mono muted">{{ profile.englishName }}</p>

        <dl class="facts">
          <div v-for="fact in facts" :key="fact.label">
            <dt>{{ fact.label }}</dt>
            <dd>{{ fact.value }}</dd>
          </div>
        </dl>

        <div class="profile-actions">
          <a class="btn btn-primary btn-sm" :href="`mailto:${profile.email}`">发邮件</a>
          <a class="btn btn-ghost btn-sm" :href="profile.github" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </aside>

      <div class="about-copy prose">
        <h2>你好，很高兴认识你</h2>
        <p v-for="paragraph in profile.about" :key="paragraph">{{ paragraph }}</p>
        <ul class="hobbies">
          <li v-for="hobby in profile.hobbies" :key="hobby" class="chip">{{ hobby }}</li>
        </ul>
      </div>
    </section>

    <section class="wrap section">
      <SectionHead eyebrow="SKILLS" title="我在学什么" desc="百分比只是给自己的粗略估计，重点是知道下一步该补什么。" />
      <ul class="skills">
        <li v-for="skill in profile.skills" :key="skill.name" class="skill panel">
          <div class="skill-top">
            <strong>{{ skill.name }}</strong>
            <span class="mono">{{ skill.level }}%</span>
          </div>
          <div class="bar" aria-hidden="true">
            <span :style="{ width: `${skill.level}%` }"></span>
          </div>
          <p>{{ skill.note }}</p>
        </li>
      </ul>
    </section>

    <section class="wrap section">
      <SectionHead eyebrow="TIMELINE" title="我的时间线" desc="从“只会打游戏”到能独立上线一个网站，用了不到一个学期。" />
      <ol class="timeline">
        <li v-for="item in profile.timeline" :key="item.title">
          <span class="timeline-date mono">{{ item.date }}</span>
          <div class="timeline-body">
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </div>
        </li>
      </ol>
    </section>

    <section class="wrap section">
      <div class="contact-panel">
        <div>
          <p class="eyebrow">CONTACT</p>
          <h2>一起学习，或者随便聊聊</h2>
          <p class="soft">如果你也在学前端、折腾服务器，或者只是想推荐一部番，都欢迎找我。</p>
        </div>
        <div class="contact-actions">
          <a class="btn btn-primary" :href="`mailto:${profile.email}`">{{ profile.email }}</a>
          <RouterLink class="btn btn-ghost" to="/about-site">看看这个站怎么做的</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: minmax(260px, 0.72fr) minmax(0, 1.28fr);
  gap: clamp(20px, 4vw, 40px);
  align-items: start;
}

.profile-card {
  position: sticky;
  top: calc(var(--header-h) + 20px);
  text-align: center;
}

.avatar {
  width: 132px;
  height: 132px;
  margin: 0 auto 16px;
  border-radius: 32px;
  box-shadow: var(--shadow);
}

.profile-card h2 {
  font-size: 1.35rem;
}

.facts {
  display: grid;
  gap: 10px;
  margin: 20px 0;
  text-align: left;
}

.facts > div {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 9px;
  border-bottom: 1px dashed var(--border);
  font-size: 0.86rem;
}

.facts dt {
  color: var(--text-mute);
}

.facts dd {
  margin: 0;
  color: var(--text);
  font-weight: 600;
  text-align: right;
  word-break: break-all;
}

.profile-actions {
  display: flex;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}

.about-copy h2 {
  margin-bottom: 16px;
  font-size: clamp(1.4rem, 2.6vw, 1.8rem);
}

.about-copy p {
  font-size: 0.98rem;
  line-height: 1.85;
}

.hobbies {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 22px;
}

.skills {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 14px;
}

.skill-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}

.skill-top strong {
  font-size: 0.98rem;
}

.skill-top span {
  color: var(--text-mute);
  font-size: 0.8rem;
}

.bar {
  height: 7px;
  margin: 10px 0 10px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--surface-2);
}

.bar span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
}

.skill p {
  color: var(--text-soft);
  font-size: 0.82rem;
  line-height: 1.6;
}

.timeline {
  position: relative;
  display: grid;
  gap: 6px;
  padding-left: 22px;
}

.timeline::before {
  content: '';
  position: absolute;
  top: 8px;
  bottom: 8px;
  left: 5px;
  width: 2px;
  background: linear-gradient(var(--accent), color-mix(in srgb, var(--accent-2) 35%, transparent));
}

.timeline li {
  position: relative;
  display: grid;
  grid-template-columns: 110px minmax(0, 1fr);
  gap: 18px;
  padding: 12px 0;
}

.timeline li::before {
  content: '';
  position: absolute;
  top: 22px;
  left: -22px;
  width: 12px;
  height: 12px;
  border: 2px solid var(--accent);
  border-radius: 50%;
  background: var(--bg);
}

.timeline-date {
  color: var(--accent);
  font-size: 0.82rem;
  font-weight: 700;
  padding-top: 2px;
}

.timeline-body h3 {
  font-size: 1rem;
}

.timeline-body p {
  margin-top: 4px;
  color: var(--text-soft);
  font-size: 0.88rem;
  line-height: 1.7;
}

.contact-panel {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
  padding: clamp(24px, 4vw, 38px);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background:
    radial-gradient(36rem 20rem at 100% 0%, color-mix(in srgb, var(--accent-2) 14%, transparent), transparent 62%),
    var(--surface);
  box-shadow: var(--shadow);
}

.contact-panel h2 {
  margin: 0.3rem 0 0.5rem;
  font-size: clamp(1.35rem, 2.6vw, 1.8rem);
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 820px) {
  .about-grid {
    grid-template-columns: 1fr;
  }

  .profile-card {
    position: static;
  }

  .timeline li {
    grid-template-columns: 1fr;
    gap: 2px;
  }
}
</style>
