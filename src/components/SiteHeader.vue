<script setup>
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useTheme } from '../composables/useTheme'
import profile from '../data/profile.json'

const { theme, toggle } = useTheme()
const route = useRoute()
const open = ref(false)

const links = [
  { to: '/home', label: '首页' },
  { to: '/about', label: '关于我' },
  { to: '/anime', label: '追番' },
  { to: '/games', label: '游戏库' },
  { to: '/arcade', label: '游乐场' },
  { to: '/tools', label: '工具箱' },
  { to: '/stack', label: '技术栈' },
  { to: '/about-site', label: '关于本站' }
]

function isActive(to) {
  return to === '/' ? route.path === '/' : route.path === to || route.path.startsWith(`${to}/`)
}

watch(
  () => route.fullPath,
  () => {
    open.value = false
  }
)
</script>

<template>
  <header class="site-header">
    <div class="wrap header-inner">
      <RouterLink to="/home" class="brand" aria-label="返回首页">
        <img class="brand-mark" src="/images/brand-icon.jpg" alt="" aria-hidden="true" width="38" height="38" />
        <span class="brand-text">
          <strong>{{ profile.name }}</strong>
          <small>个人网站</small>
        </span>
      </RouterLink>

      <nav id="site-nav" class="nav" :class="{ 'is-open': open }" aria-label="主导航">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="nav-link"
          :class="{ 'is-active': isActive(link.to) }"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <div class="header-actions">
        <button
          class="icon-btn"
          type="button"
          :aria-label="theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'"
          :title="theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'"
          @click="toggle"
        >
          <svg
            v-if="theme === 'dark'"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
          >
            <circle cx="12" cy="12" r="4.2" />
            <path
              d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.1 5.1l1.4 1.4M17.5 17.5l1.4 1.4M18.9 5.1l-1.4 1.4M6.5 17.5l-1.4 1.4"
            />
          </svg>
          <svg
            v-else
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a7 7 0 0 0 10.7 10.7Z" />
          </svg>
        </button>

        <button
          class="icon-btn menu-btn"
          type="button"
          aria-controls="site-nav"
          :aria-expanded="open"
          aria-label="打开导航菜单"
          @click="open = !open"
        >
          <svg
            v-if="!open"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <svg
            v-else
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid var(--border);
  background: color-mix(in srgb, var(--bg) 86%, transparent);
  backdrop-filter: blur(14px) saturate(140%);
}

.header-inner {
  display: flex;
  align-items: center;
  gap: 18px;
  height: var(--header-h);
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 0 0 auto;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 11px;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  color: #ffffff;
  font-size: 1.05rem;
  font-weight: 800;
  box-shadow: 0 8px 18px -8px color-mix(in srgb, var(--accent) 80%, transparent);
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.brand-text strong {
  font-size: 0.95rem;
  letter-spacing: -0.01em;
}

.brand-text small {
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  color: var(--text-mute);
}

.nav {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-left: auto;
}

.nav-link {
  padding: 0.45rem 0.75rem;
  border-radius: 999px;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-soft);
  transition: color 0.15s ease, background-color 0.15s ease;
}

.nav-link:hover {
  color: var(--text);
  background: var(--surface-2);
}

.nav-link.is-active {
  color: var(--accent);
  background: var(--accent-soft);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 6px;
}

.icon-btn {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
  color: var(--text-soft);
  transition: color 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
}

.icon-btn:hover {
  color: var(--text);
  border-color: var(--border-strong);
  transform: translateY(-1px);
}

.menu-btn {
  display: none;
}

@media (max-width: 940px) {
  .menu-btn {
    display: grid;
  }

  .nav {
    position: absolute;
    top: var(--header-h);
    left: 0;
    right: 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
    margin-left: 0;
    padding: 10px 20px 16px;
    border-bottom: 1px solid var(--border);
    background: var(--surface);
    box-shadow: var(--shadow);
  }

  .nav.is-open {
    display: flex;
  }

  .nav-link {
    padding: 0.7rem 0.8rem;
  }

  .header-actions {
    margin-left: auto;
  }
}
</style>

<style scoped>
/* Header visual refresh */
.site-header {
  top: 0;
  padding-block: 0;
  border-bottom: 1px solid var(--border);
  background-color: var(--bg);
  background-image: none;
  backdrop-filter: none;
  box-shadow: 0 8px 24px rgba(10, 15, 40, 0.045);
}

.header-inner {
  position: relative;
  height: var(--header-h);
  padding: 6px 10px 6px 12px;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  backdrop-filter: none;
}

.brand {
  gap: 11px;
}

.brand-mark {
  width: 38px;
  height: 38px;
  border-radius: 13px;
  object-fit: cover;
  background: linear-gradient(145deg, var(--accent), var(--accent-2) 72%, #f47b9a);
  box-shadow: 0 10px 22px -10px color-mix(in srgb, var(--accent) 80%, transparent);
}

.brand-text strong {
  font-size: 0.98rem;
}

.brand-text small {
  letter-spacing: 0.12em;
}

.nav {
  gap: 3px;
  padding: 4px;
  margin-left: auto;
  border: 1px solid color-mix(in srgb, var(--border) 70%, transparent);
  border-radius: 15px;
  background: color-mix(in srgb, var(--surface-2) 74%, transparent);
}

.nav-link {
  padding: 0.48rem 0.78rem;
  border-radius: 11px;
  font-size: 0.84rem;
}

.nav-link.is-active {
  color: var(--text);
  background: var(--surface);
  box-shadow: 0 5px 12px -8px rgba(46, 44, 102, 0.48);
}

.header-actions {
  gap: 7px;
  margin-left: 8px;
}

.icon-btn {
  width: 38px;
  height: 38px;
  border-color: color-mix(in srgb, var(--accent) 14%, var(--border));
  background: color-mix(in srgb, var(--surface) 82%, transparent);
  backdrop-filter: blur(12px);
}

.icon-btn:hover {
  color: var(--accent);
  border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
  background: var(--accent-soft);
}

@media (max-width: 940px) {
  .header-inner {
    padding-right: 8px;
  }

  .nav {
    top: calc(var(--header-h) + 18px);
    left: 0;
    right: 0;
    padding: 8px;
    border: 1px solid var(--border);
    border-radius: 18px;
    background: color-mix(in srgb, var(--surface) 94%, transparent);
    box-shadow: var(--shadow);
    backdrop-filter: blur(20px);
  }

  .nav-link {
    padding: 0.72rem 0.82rem;
  }
}

@media (max-width: 600px) {
  .site-header {
    top: 0;
  }

  .header-inner {
    width: calc(100% - 32px);
    height: 60px;
    padding-left: 9px;
    border-radius: 18px;
  }

  .brand-mark {
    width: 35px;
    height: 35px;
  }

  .brand-text small {
    display: none;
  }

  .nav {
    top: 70px;
  }
}
</style>