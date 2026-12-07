# VVuJ1u的个人网站

> 把学到的东西，做成看得见的样子。

一个计算机专业新生的个人网站。纯静态单页应用，用 Vue 3 + Vite 构建，部署到云服务器由 Nginx 托管。没有后端、没有数据库，所有内容都在浏览器里运行。

![首页截图](docs/assets/home-light.webp)

## 功能

| 页面 | 路径 | 内容 |
| --- | --- | --- |
| 首页 | `/` | 个人简介、数据概览、精选追番/游戏、工具入口 |
| 关于我 | `/about` | 自我介绍、技能条、学习时间线、联系方式 |
| 追番 | `/anime` | 8 部示例番剧，支持状态筛选与关键词搜索 |
| 游戏 | `/games` | 8 款示例游戏，支持状态筛选、搜索与总时长统计 |
| 工具箱 | `/tools` | 6 个纯前端小工具 |
| 技术栈 | `/stack` | 这个网站真正用到的技术、用途与学习路线 |
| 关于本站 | `/about-site` | 站点信息、更新日志、关键提交记录 |
| 404 | 任意未知路径 | 兜底页面 |

### 工具箱

| 工具 | 用到的浏览器能力 |
| --- | --- |
| 番茄钟 | `setInterval`、`localStorage`、Web Audio |
| 待办清单 | `localStorage`、列表增删改查 |
| 密码生成器 | `crypto.getRandomValues`、剪贴板 API |
| 编解码工具 | `TextEncoder` / `btoa` / `encodeURIComponent` |
| 单位换算 | 纯计算（含温度偏移量） |
| 打字速度测试 | 输入事件、计时器、字符比对 |

## 技术栈

- **Vue 3**（组合式 API）+ **Vue Router 4**（history 模式）
- **Vite 7** 构建，产物为纯静态文件
- **原生 CSS**：CSS 变量、Grid/Flex、深浅色主题，无 UI 组件库
- **Nginx** 托管 `dist/`，`try_files` 支持 SPA 刷新
- **Git** 管理版本，GitHub 托管远程仓库

## 本地运行

要求 Node.js >= 20.19（Vite 7 的最低要求）。

```bash
npm install
npm run dev       # 开发服务器 http://localhost:5173
npm run build     # 生产构建，输出到 dist/
npm run preview   # 本地预览构建结果 http://localhost:4173
```

国内网络下载依赖慢时，可以临时换镜像：

```bash
npm install --registry=https://registry.npmmirror.com
```

## 目录结构

```text
.
├─ public/                 # 静态资源（favicon、头像、封面）
│  └─ covers/              # 追番/游戏封面，已压缩到 460px 宽
├─ scripts/                # 一次性脚本：抓取封面、压缩图片
├─ src/
│  ├─ assets/main.css      # 设计变量与全局样式
│  ├─ components/          # 页头、页脚、区块标题、媒体卡片
│  ├─ composables/         # useTheme 主题切换
│  ├─ data/                # JSON 内容数据（改内容只改这里）
│  ├─ router/index.js      # 路由表与页面标题
│  ├─ tools/               # 6 个工具组件 + 注册表
│  ├─ views/               # 9 个页面组件
│  ├─ App.vue
│  └─ main.js
├─ deploy/                 # Nginx 配置与部署脚本
├─ docs/                   # 全部项目文档（Markdown）
├─ index.html
└─ vite.config.js
```

## 替换成你自己的内容

| 文件 | 改什么 |
| --- | --- |
| `src/data/profile.json` | 姓名、专业、简介、技能、时间线、联系方式；把 `isSample` 改成 `false`，页脚的示例提示会消失 |
| `src/data/anime.json` | 番剧名称、年份、状态、评分、短评、标签、封面路径 |
| `src/data/games.json` | 游戏名称、平台、时长、状态、评分、短评、封面路径 |
| `src/data/stack.json` | 技术栈分组、熟练度、用途、学习路线 |
| `src/data/site.json` | 站点信息、更新日志、提交记录 |
| `public/covers/` | 替换封面图，保持 JSON 里的文件名一致 |
| `public/avatar.png` | 换成自己的头像（建议 1:1 正方形） |
| `index.html` | 网页标题、描述、作者 |

## 部署

目标环境：腾讯云轻量应用服务器（Ubuntu 24.04）+ Nginx。

```bash
npm run build
scp -r ./dist/* deploy@<服务器IP>:/var/www/personal-site/
```

完整步骤、Nginx 配置、域名与备案说明、排错清单见 [docs/06-部署文档.md](docs/06-部署文档.md)。

## 文档索引

| 文档 | 内容 |
| --- | --- |
| [01-需求分析](docs/01-需求分析.md) | 功能需求、非功能需求、验收标准 |
| [02-技术方案](docs/02-技术方案.md) | 选型理由、架构、路由、数据模型 |
| [03-页面与内容设计](docs/03-页面与内容设计.md) | 视觉规范、页面结构、内容替换 |
| [04-开发日志](docs/04-开发日志.md) | 开发过程、遇到的问题与解决 |
| [05-Git版本管理记录](docs/05-Git版本管理记录.md) | 提交规范、关键提交、tag、远程仓库 |
| [06-部署文档](docs/06-部署文档.md) | 购买服务器到公网访问的完整步骤 |
| [07-测试与验收](docs/07-测试与验收.md) | 测试用例、兼容性、验收清单 |
| [08-AI使用说明](docs/08-AI使用说明.md) | AI 参与方式与人工验证 |
| [09-项目总结](docs/09-项目总结.md) | 完成度、收获、不足与后续计划 |
| [10-演示脚本](docs/10-演示脚本.md) | 现场演示流程、话术与应急预案 |

## Git 与版本

提交信息采用 `<type>(<scope>): <说明>` 格式，一个功能一次提交。

| 版本 | 内容 |
| --- | --- |
| v0.1.0 | 项目骨架与全局布局 |
| v0.2.0 | 内容页面完成 |
| v0.3.0 | 工具箱完成 |
| v1.0.0 | 文档、部署准备与最终验收 |

截至本地开发完成，共 22 次提交（其中 14 次功能开发、8 次文档与部署），完整记录见 [docs/05-Git版本管理记录.md](docs/05-Git版本管理记录.md)。

## 说明

- 站内姓名、学校、邮箱、追番与游戏均为**示例数据**，替换后请把 `profile.json` 里的 `isSample` 改为 `false`。
- 页面与组件在 AI 辅助下完成，使用方式与人工修改记录在 [docs/08-AI使用说明.md](docs/08-AI使用说明.md)。
- 追番/游戏封面来自公开的作品封面图，仅用于个人学习与课程演示，版权归原作者及发行方所有。

## License

MIT
