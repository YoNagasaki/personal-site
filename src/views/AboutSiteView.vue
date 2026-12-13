<script setup>
import TrackLabel from '../components/TrackLabel.vue'
import { RouterLink } from 'vue-router'
import site from '../data/site.json'
import SectionHead from '../components/SectionHead.vue'

const info = [
  { label: '上线时间', value: site.site.launchDate },
  { label: '技术栈', value: site.site.stack },
  { label: '服务器', value: site.site.server },
  { label: '系统 / Web 服务器', value: `${site.site.os} / ${site.site.webServer}` },
  { label: '域名', value: site.site.domain },
  { label: '开源协议', value: site.site.license }
]
</script>

<template>
  <div class="about-site">
    <header class="wrap page-head">
      <TrackLabel label="BEHIND THE SITE" />
      <h1>关于本站</h1>
      <p class="lead">
        这个页面把“作业要求”变成了可以看的东西：用了什么技术、怎么部署、改过哪些版本、提交过什么。
      </p>
    </header>

    <div class="wrap">
      <div class="grid-2">
        <section class="panel">
          <h2>站点信息</h2>
          <dl class="info">
            <div v-for="item in info" :key="item.label">
              <dt>{{ item.label }}</dt>
              <dd>{{ item.value }}</dd>
            </div>
          </dl>
          <a class="repo-link" :href="site.site.repo" target="_blank" rel="noopener noreferrer">
            查看 GitHub 仓库 ↗
          </a>
        </section>

        <section class="panel">
          <h2>怎么上线的</h2>
          <ol class="steps">
            <li><span class="mono">01</span>本地 <code>npm run build</code> 生成 <code>dist/</code></li>
            <li><span class="mono">02</span>用 <code>scp</code> 把文件传到服务器 <code>/var/www/personal-site</code></li>
            <li><span class="mono">03</span>Nginx 指向该目录，并配置 SPA 路由回退</li>
            <li><span class="mono">04</span>安全组放行 80 端口，浏览器访问公网 IP</li>
          </ol>
          <p class="small muted">完整命令和排错记录见仓库里的 <code>docs/06-部署文档.md</code>。</p>
        </section>
      </div>

      <section class="section">
        <SectionHead eyebrow="CHANGELOG" title="更新日志" desc="版本号和 Git tag 一一对应。" />
        <ol class="changelog">
          <li v-for="release in site.changelog" :key="release.version">
            <div class="release-head">
              <strong class="mono">{{ release.version }}</strong>
              <span class="muted mono">{{ release.date }}</span>
            </div>
            <ul>
              <li v-for="item in release.items" :key="item">{{ item }}</li>
            </ul>
          </li>
        </ol>
      </section>

      <section class="section">
        <SectionHead
          eyebrow="COMMITS"
          title="关键提交"
          desc="从初始化到上线，每一步都能在 Git 历史里找到。"
        />
        <div v-if="site.commits.length" class="table-wrap">
          <table class="table">
            <thead>
              <tr>
                <th>提交</th>
                <th>说明</th>
                <th>日期</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="commit in site.commits" :key="commit.hash">
                <td><code>{{ commit.hash }}</code></td>
                <td>{{ commit.message }}</td>
                <td class="muted">{{ commit.date }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="empty-state">
          <strong>提交记录整理中</strong>
          <p>完整历史可以直接在仓库里执行 <code>git log --oneline --graph</code> 查看。</p>
        </div>
      </section>

      <section class="section">
        <div class="notes-grid">
          <article class="panel">
            <h2>AI 是怎么参与的</h2>
            <p class="soft small">
              页面结构、组件代码和文档初稿由 AI 辅助生成，我负责提需求、确认设计、逐页验收和修改内容。
              课程允许使用 AI，具体用法记录在 <code>docs/08-AI使用说明.md</code>。
            </p>
          </article>
          <article class="panel">
            <h2>素材说明</h2>
            <p class="soft small">
              追番与游戏封面来自公开的作品封面图，仅用于个人学习与课程演示，版权归原作者及发行方所有。
              如果权利人要求，会立即替换为纯色占位图。
            </p>
          </article>
        </div>
        <RouterLink class="back-home" to="/home">← 回到首页</RouterLink>
      </section>
    </div>
  </div>
</template>

<style scoped>
h2 {
  font-size: 1.15rem;
}

.info {
  display: grid;
  gap: 9px;
  margin: 14px 0 18px;
}

.info > div {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 8px;
  border-bottom: 1px dashed var(--border);
  font-size: 0.86rem;
}

.info dt {
  color: var(--text-mute);
  white-space: nowrap;
}

.info dd {
  margin: 0;
  text-align: right;
  word-break: break-word;
}

.repo-link {
  color: var(--accent);
  font-size: 0.86rem;
  font-weight: 650;
}

.repo-link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.steps {
  display: grid;
  gap: 10px;
  margin: 14px 0;
}

.steps li {
  display: flex;
  gap: 10px;
  color: var(--text-soft);
  font-size: 0.88rem;
  line-height: 1.6;
}

.steps .mono {
  flex: 0 0 auto;
  color: var(--accent);
  font-size: 0.78rem;
  font-weight: 700;
}

code {
  padding: 0.1rem 0.35rem;
  border-radius: 6px;
  background: var(--surface-2);
  font-family: var(--font-mono);
  font-size: 0.88em;
}

.changelog {
  display: grid;
  gap: 14px;
}

.changelog > li {
  padding: 18px 20px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
}

.release-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
}

.changelog ul {
  display: grid;
  gap: 6px;
}

.changelog ul li {
  position: relative;
  padding-left: 16px;
  color: var(--text-soft);
  font-size: 0.88rem;
}

.changelog ul li::before {
  content: '';
  position: absolute;
  top: 0.68em;
  left: 2px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
}

.notes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 14px;
}

.notes-grid h2 {
  margin-bottom: 8px;
}

.back-home {
  display: inline-block;
  margin-top: 24px;
  color: var(--text-mute);
  font-size: 0.88rem;
}

.back-home:hover {
  color: var(--accent);
}
</style>
