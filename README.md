# VVuJ1u 的个人网站

我在这里记录追过的番剧、玩过的游戏和学习经历，也做了一些打开浏览器就能用的工具和小游戏。

**185 部番剧 · 134 款游戏记录 · 19 个工具 · 7 款小游戏**

[本地运行](#本地运行) · [部署指南](deploy/Ubuntu.md) · [开发历程](docs/11-项目开发历程与功能总结.md)

![VVuJ1u 网站入口页，右下角为悬浮音乐播放器](docs/assets/portal.webp)

## 逛逛网站

从 `/` 进入个人主页。站点支持浅色和深色主题，并为手机调整了导航和卡片布局。右下角的播放器可以切歌、拖动进度、切换循环模式，浏览不同页面时音乐会继续播放。

| 页面 | 路径 | 可以做什么 |
| --- | --- | --- |
| 首页 | `/home` | 查看精选番剧、最近在玩的游戏、常用工具和访问统计 |
| 关于我 | `/about` | 浏览个人简介、技能、学习时间线和联系方式 |
| 追番 | `/anime` | 按状态和关键词筛选番剧，每页最多 24 部，点击封面查看详情 |
| 游戏库 | `/games` | 搜索 Steam 游戏，查看游玩时长、状态、评分和短评 |
| 游乐场 | `/arcade` | 直接开一局小游戏，成绩保存在当前浏览器 |
| 工具箱 | `/tools` | 按分类或关键词查找工具，每个工具都有独立的 `/tools/:id` 地址 |
| 技术栈 | `/stack` | 查看项目所用技术和学习路线 |
| 关于本站 | `/about-site` | 查看站点信息、更新日志和关键提交 |

### 游乐场

**节奏舞台**支持键盘 `D`、`F`、`J`、`K` 和触屏操作，开局时会暂停背景音乐。其余六款是合成星球、扫雷、天空之塔、反应挑战、五子棋和记忆翻牌。无需注册，成绩不跨设备同步。

### 工具箱

| 分类 | 工具 |
| --- | --- |
| 日常 | 番茄钟、待办清单、单位换算、打字速度测试、随机抽签与决定转盘 |
| 音视频 | NCM 转 MP3、视频提取音频、音频格式转换 |
| 图片 | 图片压缩、图片格式转换、图片拼接、图片取色器、二维码生成器 |
| 文件 | 图片转 PDF、PDF 合并拆分 |
| 开发 | 密码生成器、编解码工具、JSON 格式化、时间戳转换 |

文件在浏览器内处理，不上传到统计服务。视频提取音频使用**本地文件**，不解析视频分享链接。视频提取和音频转换限制为 100 MB、10 分钟，支持的格式取决于浏览器的解码能力。

`/tools/ncm-to-mp3` 一次处理一个不超过 100 MB 的 NCM 文件。原音轨为 MP3 时直接导出，为 FLAC 时转为 320 kbps MP3。请仅处理有权转换的文件。

### 访问统计

首页左侧可以切换今日、近 7 天、近 30 天和全部时间，查看访问量、访客数和最近 5 分钟在线人数。展开卡片可查看最常用的三个工具和最常玩的三款游戏。页脚显示累计访问量、访客数、在线人数和运行天数。

访客数按浏览器随机标识去重，不等同于实际人数。统计数据库保存标识的散列值，不记录完整 IP、工具输入内容或用户文件。

## 本地运行

前端使用 Vue 3、Vue Router 4、Vite 7 和原生 CSS。准备 Node.js 20.19+（20.x）或 22.12 及以上版本，使用 npm 安装锁定的依赖。

```bash
git clone https://github.com/YoNagasaki/personal-site.git
cd personal-site
npm ci
npm run dev
```

打开 [本地入口页](http://localhost:5173/)。浏览页面、使用工具和游玩小游戏不需要配置 Steam API Key。

**启用访问统计**：在项目根目录另开一个终端，使用 Python 3 运行以下命令。开发服务器会将 `POST /api/stats` 转发到 `127.0.0.1:8787`。不启动此服务时，页面无法取得真实统计数据。

```bash
python backend/stats.py
```

**配置音乐**：仓库不包含歌单的 MP3 文件。要启用播放，请在 `public/audio/` 放入有权使用的音频，文件名与 [MiniPlayer.vue](src/components/MiniPlayer.vue) 中的歌曲 `id` 对应，例如 `natsugasumi.mp3`。替换曲目时一并更新歌名、歌手和 `public/images/` 中的封面。

### 测试与构建

```bash
python -m unittest discover -s backend
npm run build
npm run preview
```

`npm run build` 生成 `dist/`，`npm run preview` 用于本地预览构建结果。完整部署时还需要单独运行统计服务。

## 更新内容

| 要修改的内容 | 文件或目录 |
| --- | --- |
| 个人资料、技能、学习时间线 | [profile.json](src/data/profile.json) |
| 追番列表 | [anime-catalog.js](src/data/anime-catalog.js) 合并个人记录、B 站追番和推荐数据 |
| 游戏库 | [games.json](src/data/games.json) |
| 工具与小游戏 | [工具注册表](src/tools/registry.js)、[工具分类](src/views/ToolsView.vue)、[游乐场](src/arcade/) |
| 技术栈与站点信息 | [stack.json](src/data/stack.json)、[site.json](src/data/site.json) |
| 路由和全局样式 | [路由表](src/router/index.js)、[main.css](src/assets/main.css) |

### 手动同步 Steam 游戏库

页面默认读取仓库内的游戏数据。要同步自己的游戏库，请先在 [同步脚本](scripts/sync-steam-games.mjs) 中将 `steamId` 改为自己的 Steam ID，并确保游戏详情对接口可见。在项目根目录创建 `.env.local`：

```dotenv
STEAM_WEB_API_KEY=你的Steam_Web_API_Key
```

运行 `npm run sync:steam` 后，检查 `git diff -- src/data/games.json`，确认游玩时长、评分和短评符合预期再提交。不要把密钥写入前端代码或提交到仓库。

## 部署

线上环境使用腾讯云轻量应用服务器和 Ubuntu Server 24.04 LTS。Nginx 托管 `dist/`，通过 `try_files` 让直接访问或刷新子路由时仍能加载应用。统计接口由 Nginx 转发给 Gunicorn 运行的 [Python 服务](backend/stats.py)，使用 SQLite 存储数据，由 systemd 管理进程。

首次部署参考 [Ubuntu 部署指南](deploy/Ubuntu.md)。后续可用 [deploy.ps1](deploy/deploy.ps1) 更新前端。推送到 GitHub 不会自动更新服务器上的网站。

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
| [11-项目开发历程与功能总结](docs/11-项目开发历程与功能总结.md) | 页面改版、内容导入、工具与小游戏、统计服务和上线记录 |

## 素材说明

背景壁纸、头像、番剧和游戏封面等素材用于个人学习与课程演示，版权归各自权利人所有。复用或公开发布前请确认授权。
