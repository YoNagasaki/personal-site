import { defineAsyncComponent } from 'vue'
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
    tags: ['清单', '日常'],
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
  },
  {
    id: 'image-compression',
    name: '图片压缩',
    short: '调整画质和尺寸，减小图片体积',
    icon: '🖼️',
    desc: '拖入图片，调整画质和最长边，对比体积变化并下载 WebP 或 JPG。图片不会上传。',
    tags: ['图片', '压缩'],
    accent: 'linear-gradient(135deg,#f472b6,#8b5cf6)',
    component: defineAsyncComponent(() => import('./ImageCompressionTool.vue'))
  },
  {
    id: 'qr-code',
    name: '二维码生成器',
    short: '网址或文本转二维码',
    icon: '📱',
    desc: '把个人主页、链接或文字生成可扫描的二维码，支持预览和下载 PNG。',
    tags: ['二维码', '分享'],
    accent: 'linear-gradient(135deg,#14b8a6,#3b82f6)',
    component: defineAsyncComponent(() => import('./QrCodeTool.vue'))
  },
  {
    id: 'ncm-to-mp3',
    name: 'NCM 转 MP3',
    short: '网易云音乐文件转 MP3',
    icon: '🎧',
    desc: '把本地的网易云音乐 NCM 文件转为 MP3，支持试听和下载。文件不会上传。',
    tags: ['音频', 'MP3'],
    accent: 'linear-gradient(135deg,#f47291,#a855f7)',
    component: defineAsyncComponent(() => import('./NcmToMp3Tool.vue'))
  },
  {
    id: 'video-audio', name: '视频提取音频', short: '视频', icon: '🎬',
    desc: '从本地视频中提取音轨，试听并保存为 MP3 或 WAV。', tags: ['音视频', '视频'],
    accent: 'linear-gradient(135deg,#367ed5,#8e72ef)',
    component: defineAsyncComponent(() => import('./AudioTools.vue'))
  },
  {
    id: 'audio-format', name: '音频格式转换', short: '音频', icon: '🎵',
    desc: '将浏览器支持的音频转成 MP3 或 WAV。', tags: ['音视频', '音频'],
    accent: 'linear-gradient(135deg,#ff8a91,#c558ab)',
    component: defineAsyncComponent(() => import('./AudioTools.vue'))
  },
  {
    id: 'image-format', name: '图片格式转换', short: '格式', icon: '🌅',
    desc: '在 PNG、JPG 和 WebP 之间转换图片格式。', tags: ['图片', '格式'],
    accent: 'linear-gradient(135deg,#21b5a1,#4783da)',
    component: defineAsyncComponent(() => import('./ImageTools.vue'))
  },
  {
    id: 'image-join', name: '图片拼接', short: '拼接', icon: '🧩',
    desc: '调整图片顺序，横向或纵向拼成一张长图。', tags: ['图片', '拼接'],
    accent: 'linear-gradient(135deg,#367ed5,#8e72ef)',
    component: defineAsyncComponent(() => import('./ImageTools.vue'))
  },
  {
    id: 'color-picker', name: '图片取色器', short: '颜色', icon: '🎨',
    desc: '点击图片任意位置，获取 HEX 和 RGB 色值。', tags: ['图片', '颜色'],
    accent: 'linear-gradient(135deg,#ff8a91,#c558ab)',
    component: defineAsyncComponent(() => import('./ImageTools.vue'))
  },
  {
    id: 'pdf-pages', name: 'PDF 合并拆分', short: 'PDF', icon: '📄',
    desc: '合并多份 PDF，或按页码提取需要的页面。', tags: ['文件', 'PDF'],
    accent: 'linear-gradient(135deg,#21b5a1,#4783da)',
    component: defineAsyncComponent(() => import('./PdfTools.vue'))
  },
  {
    id: 'image-pdf', name: '图片转 PDF', short: '图片', icon: '📚',
    desc: '按指定顺序将多张图片整理为一份 PDF。', tags: ['文件', '图片'],
    accent: 'linear-gradient(135deg,#367ed5,#8e72ef)',
    component: defineAsyncComponent(() => import('./PdfTools.vue'))
  },
  {
    id: 'json', name: 'JSON 格式化', short: 'JSON', icon: '🧑‍💻',
    desc: '校验 JSON 语法，缩进排版或压缩为一行。', tags: ['开发', 'JSON'],
    accent: 'linear-gradient(135deg,#ff8a91,#c558ab)',
    component: defineAsyncComponent(() => import('./JsonTool.vue'))
  },
  {
    id: 'timestamp', name: '时间戳转换', short: '时间', icon: '⏱️',
    desc: 'Unix 秒、毫秒时间戳与本地日期时间互转。', tags: ['开发', '时间'],
    accent: 'linear-gradient(135deg,#21b5a1,#4783da)',
    component: defineAsyncComponent(() => import('./TimestampTool.vue'))
  },
  {
    id: 'draw', name: '随机抽签与决定转盘', short: '抽签', icon: '🎡',
    desc: '每行写一个选项，直接抽签或交给转盘决定。', tags: ['日常', '抽签'],
    accent: 'linear-gradient(135deg,#367ed5,#8e72ef)',
    component: defineAsyncComponent(() => import('./DrawTool.vue'))
  }
]

export function getTool(id) {
  return tools.find((tool) => tool.id === id)
}
