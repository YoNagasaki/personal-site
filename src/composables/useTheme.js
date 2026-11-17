import { ref, watch } from 'vue'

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
  function toggle() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  return { theme, toggle }
}
