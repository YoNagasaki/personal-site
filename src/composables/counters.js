import { shallowRef } from 'vue'

export const counters = shallowRef(null)
let visitor
let latest = 0
function visitorId() {
  if (visitor) return visitor
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  visitor = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')
  try {
    const saved = localStorage.getItem('site:visitor')
    if (/^[a-f0-9]{32}$/.test(saved)) visitor = saved
    else localStorage.setItem('site:visitor', visitor)
  } catch { /* 禁用存储时只在当前页面有效 */ }
  return visitor
}

export async function track(event) {
  const sequence = ++latest
  try {
    const response = await fetch('/api/stats', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ visitor: visitorId(), event }), referrerPolicy: 'no-referrer'
    })
    if (!response.ok) throw new Error()
    const data = await response.json()
    if (sequence === latest) counters.value = data
  } catch {
    if (sequence === latest) counters.value = null
  }
}

export function startCounters(router) {
  router.afterEach((to, from, failure) => {
    if (!failure && (!from.matched.length || from.path !== to.path)) track('view')
  })
  const heartbeat = () => { if (!document.hidden) track('pulse') }
  document.addEventListener('visibilitychange', heartbeat)
  setInterval(heartbeat, 90000)
}
