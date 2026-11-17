<script setup>
import { computed, ref, watch } from 'vue'

const STORAGE_KEY = 'todo-items'
const filters = [
  { id: 'all', label: '全部' },
  { id: 'active', label: '未完成' },
  { id: 'done', label: '已完成' }
]

const items = ref(load())
const draft = ref('')
const filter = ref('all')

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(raw) ? raw : []
  } catch (error) {
    return []
  }
}

watch(
  items,
  (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    } catch (error) {
      // 忽略隐私模式下的写入失败
    }
  },
  { deep: true }
)

const filtered = computed(() => {
  if (filter.value === 'active') return items.value.filter((item) => !item.done)
  if (filter.value === 'done') return items.value.filter((item) => item.done)
  return items.value
})

const left = computed(() => items.value.filter((item) => !item.done).length)
const doneCount = computed(() => items.value.filter((item) => item.done).length)

function add() {
  const text = draft.value.trim()
  if (!text) return
  items.value.unshift({ id: `${Date.now()}-${Math.random()}`, text, done: false })
  draft.value = ''
}

function toggle(id) {
  const item = items.value.find((entry) => entry.id === id)
  if (item) item.done = !item.done
}

function remove(id) {
  items.value = items.value.filter((item) => item.id !== id)
}

function clearDone() {
  items.value = items.value.filter((item) => !item.done)
}
</script>

<template>
  <div class="tool-panel todo">
    <form class="add-row" @submit.prevent="add">
      <input
        v-model="draft"
        class="input"
        type="text"
        maxlength="80"
        placeholder="今天要做什么？按回车添加"
        aria-label="新的待办事项"
      />
      <button class="btn btn-primary" type="submit">添加</button>
    </form>

    <div class="list-toolbar">
      <div class="seg">
        <button
          v-for="item in filters"
          :key="item.id"
          type="button"
          :class="{ 'is-active': filter === item.id }"
          @click="filter = item.id"
        >
          {{ item.label }}
        </button>
      </div>
      <button class="clear" type="button" :disabled="!doneCount" @click="clearDone">
        清除已完成
      </button>
    </div>

    <ul v-if="filtered.length" class="todo-list">
      <li v-for="item in filtered" :key="item.id" :class="{ 'is-done': item.done }">
        <button
          class="checkbox"
          type="button"
          role="checkbox"
          :aria-checked="item.done"
          :aria-label="item.done ? `标记 ${item.text} 为未完成` : `标记 ${item.text} 为已完成`"
          @click="toggle(item.id)"
        >
          <span v-if="item.done" aria-hidden="true">✓</span>
        </button>
        <span class="text">{{ item.text }}</span>
        <button class="remove" type="button" aria-label="删除这条待办" @click="remove(item.id)">×</button>
      </li>
    </ul>

    <div v-else class="empty-state">
      <strong>{{ items.length ? '这个分类是空的' : '还没有待办' }}</strong>
      <p>{{ items.length ? '切到“全部”看看其他任务。' : '在上面输入一件事，回车就加进来了。' }}</p>
    </div>

    <p class="hint">共 {{ items.length }} 条，未完成 {{ left }} 条。数据保存在浏览器 localStorage。</p>
  </div>
</template>

<style scoped>
.add-row {
  display: flex;
  gap: 10px;
}

.add-row .input {
  flex: 1;
}

.list-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 18px 0 12px;
}

.clear {
  border: 0;
  background: transparent;
  color: var(--text-mute);
  font-size: 0.82rem;
}

.clear:hover:not(:disabled) {
  color: var(--danger);
}

.clear:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.todo-list {
  display: grid;
  gap: 6px;
}

.todo-list li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface-2);
}

.checkbox {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 20px;
  height: 20px;
  border: 1.5px solid var(--border-strong);
  border-radius: 6px;
  background: var(--surface);
  color: #ffffff;
  font-size: 0.75rem;
  line-height: 1;
}

.is-done .checkbox {
  border-color: var(--ok);
  background: var(--ok);
}

.text {
  flex: 1;
  min-width: 0;
  font-size: 0.92rem;
  word-break: break-word;
}

.is-done .text {
  color: var(--text-mute);
  text-decoration: line-through;
}

.remove {
  border: 0;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: transparent;
  color: var(--text-mute);
  font-size: 1.1rem;
  line-height: 1;
}

.remove:hover {
  color: var(--danger);
  background: var(--danger-soft);
}

@media (max-width: 520px) {
  .add-row {
    flex-direction: column;
  }
}
</style>
