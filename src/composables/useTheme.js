import { nextTick, ref, watch } from 'vue'

// 主题状态是全局共享的：页头切换后，所有组件读到的都是同一个值
const theme = ref(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

watch(theme, (value) => {
  document.documentElement.dataset.theme = value
  try {
    localStorage.setItem('theme', value)
  } catch (error) {
    // 隐私模式下 localStorage 可能不可用，忽略即可
  }
})

export function useTheme() {
  function toggle(event) {
    function switchTheme() {
      theme.value = theme.value === 'dark' ? 'light' : 'dark'
      return nextTick()
    }
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return switchTheme()
    }
    const button = event.currentTarget.getBoundingClientRect()
    const x = button.left + button.width / 2
    const y = button.top + button.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const transition = document.startViewTransition(switchTheme)
    // Rapid clicks or a hidden tab can skip the animation without cancelling the theme change.
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [0, radius].map((r) => `circle(${r}px at ${x}px ${y}px)`) },
        { duration: 460, easing: 'ease-out', pseudoElement: '::view-transition-new(root)' }
      )
    }).catch(() => {})
  }

  return { theme, toggle }
}
