import PomodoroTool from './PomodoroTool.vue'
import TodoTool from './TodoTool.vue'
import PasswordTool from './PasswordTool.vue'
import CodecTool from './CodecTool.vue'
import UnitTool from './UnitTool.vue'
import TypingTool from './TypingTool.vue'

export const tools = [
  {
    id: 'pomodoro',
    name: '番茄钟',
    short: '25 分钟专注计时',
    icon: '🍅',
    desc: '25 分钟专注 + 5 分钟休息，帮你把注意力放回一件事上。',
    tags: ['时间管理', '效率'],
    accent: 'linear-gradient(135deg,#fb7185,#f97316)',
    component: PomodoroTool
  },
  {
    id: 'todo',
    name: '待办清单',
    short: '今天要做的事',
    icon: '✅',
    desc: '把要做的事写下来，完成一件划掉一件，数据保存在本地。',
    tags: ['清单', '本地存储'],
    accent: 'linear-gradient(135deg,#34d399,#0ea5e9)',
    component: TodoTool
  },
  {
    id: 'password',
    name: '密码生成器',
    short: '随机、够长、可复制',
    icon: '🔐',
    desc: '用浏览器的加密随机数生成密码，可以选长度和字符类型。',
    tags: ['安全', 'crypto'],
    accent: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
    component: PasswordTool
  },
  {
    id: 'codec',
    name: '编解码工具',
    short: 'Base64 / URL',
    icon: '🔡',
    desc: '文本与 Base64、URL 编码互转，支持中文和 emoji。',
    tags: ['编码', '开发'],
    accent: 'linear-gradient(135deg,#0ea5e9,#22d3ee)',
    component: CodecTool
  },
  {
    id: 'unit',
    name: '单位换算',
    short: '长度 / 质量 / 温度 / 存储',
    icon: '📏',
    desc: '常用的四类单位换算，输入即算，不需要点按钮。',
    tags: ['换算', '日常'],
    accent: 'linear-gradient(135deg,#f59e0b,#f43f5e)',
    component: UnitTool
  },
  {
    id: 'typing',
    name: '打字速度测试',
    short: '60 秒看看手速',
    icon: '⌨️',
    desc: '60 秒内照着段落打字，统计速度与正确率。',
    tags: ['练习', '统计'],
    accent: 'linear-gradient(135deg,#8b5cf6,#ec4899)',
    component: TypingTool
  }
]

export function getTool(id) {
  return tools.find((tool) => tool.id === id)
}
