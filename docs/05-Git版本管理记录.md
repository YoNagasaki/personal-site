# Git 版本管理记录

## 1. 为什么用 Git

- 每一步可回溯：改坏了能回到上一个可用版本；
- 过程可展示：老师能看到"先做什么、后做什么"，而不是最后一次性交代码；
- 便于协作与备份：推送到 GitHub 后，本地电脑坏了代码还在；
- 与部署配合：服务器上只放构建产物，源码和历史都在仓库里。

## 2. 提交规范

格式：

```text
<type>(<scope>): <简短说明>
```

| type | 含义 | 示例 |
| --- | --- | --- |
| feat | 新功能 | `feat(anime): 追番列表、状态筛选与搜索` |
| fix | 修复问题 | `fix: 修复移动端导航遮挡内容` |
| style | 样式调整（不影响逻辑） | `style: 全局设计变量与响应式样式` |
| docs | 文档 | `docs: 补全部署文档与排错清单` |
| chore | 构建、依赖、脚本 | `chore: 初始化 Vite + Vue 3 项目配置` |
| refactor | 重构 | `refactor: 抽取媒体卡片组件` |

约定：

1. 一个功能/一个页面一次提交，不把多个不相关改动混在一起；
2. 说明用中文，动词开头，不超过 50 字；
3. 不提交 `node_modules/`、`dist/`、`.env`、服务器密码；
4. 每个可用节点打 tag。

## 3. 分支策略

本项目为单人开发，采用简化策略：

- `main` 为主分支，始终保持可构建；
- 功能直接在 `main` 上小步提交，不额外开分支（降低新生的操作负担）；
- 后续多人协作时再引入 `feat/*`、`fix/*` 分支与 Pull Request。

## 4. 关键提交记录

仓库初始化后按功能拆分提交，共 14 次（截至 v1.0.0 文档提交前）：

| # | 提交 | 日期 | 说明 | 对应需求 |
| --- | --- | --- | --- | --- |
| 1 | `0737228` | 2026-11-17 | chore: 初始化 Vite + Vue 3 项目配置 | 基础 |
| 2 | `cfaa0f0` | 2026-11-17 | feat: 应用入口、路由与主题切换 | FR-08 |
| 3 | `acbbd42` | 2026-11-17 | style: 全局设计变量与响应式样式 | FR-09 |
| 4 | `2f22dcf` | 2026-11-17 | feat(layout): 页头导航、页脚与深浅色切换 | FR-08/09 |
| 5 | `d233e06` | 2026-11-17 | feat(data): 添加个人资料、追番、游戏与技术栈示例数据 | FR-02/03/04/06 |
| 6 | `fe1c13d` | 2026-11-17 | feat(home): 首页英雄区、数据概览与内容精选 | FR-01 |
| 7 | `5028c02` | 2026-11-17 | feat(anime): 追番列表、状态筛选与搜索 | FR-03 |
| 8 | `e7076ef` | 2026-11-17 | feat(games): 游戏记录页与状态筛选 | FR-04 |
| 9 | `9cfb119` | 2026-11-17 | feat(about): 个人介绍、技能条与学习时间线 | FR-02 |
| 10 | `3f9b650` | 2026-11-17 | feat(stack): 技术栈展示与学习路线 | FR-06 |
| 11 | `c9d3caa` | 2026-11-17 | feat(about-site): 站点信息、更新日志与提交记录 | FR-07 |
| 12 | `0246386` | 2026-11-17 | feat(tools): 工具箱、详情页与 6 个纯前端工具 | FR-05 |
| 13 | `e9d0340` | 2026-11-17 | feat: 404 页面与本地封面资源 | FR-10 |
| 14 | `3723650` | 2026-11-17 | chore: 添加封面抓取与压缩脚本 | 工程 |

查看完整历史：

```bash
git log --oneline --graph --decorate
```

## 5. 版本 tag

| tag | 提交 | 含义 |
| --- | --- | --- |
| `v0.1.0` | `2f22dcf` | 项目骨架与全局布局完成 |
| `v0.2.0` | `c9d3caa` | 6 个内容页面完成 |
| `v0.3.0` | `0246386` | 工具箱与 6 个工具完成 |
| `v1.0.0` | 文档提交 | 文档、部署准备与验收完成 |

Tag 使用附注标签，带说明：

```bash
git tag -a v0.1.0 -m "v0.1.0 项目骨架与全局布局"
git tag -l
git show v0.3.0 --stat
```

## 6. 远程仓库（GitHub）

当前本地仓库的提交作者已配置为：

```text
user.name  = YoNagasaki
user.email = 13231666817@163.com
```

创建并推送（在 GitHub 上新建 **public** 仓库 `personal-site`，不要勾选 README / .gitignore，避免冲突）：

```bash
git remote add origin https://github.com/YoNagasaki/personal-site.git
git branch -M main
git push -u origin main
git push origin --tags
```

如果推送时要求登录，选择 "Sign in with your browser"，用 GitHub 账号授权即可（Git for Windows 自带凭据管理器）。

推送完成后检查：

```bash
git remote -v
git log --oneline -5
```

## 7. 常用命令速查

```bash
git status                 # 看当前改了哪些文件
git diff                   # 看具体改动
git add <文件>             # 暂存指定文件
git commit -m "说明"       # 提交
git log --oneline --graph  # 看历史
git tag -a v1.0.0 -m "说明"
git push                   # 推送到远程
git restore <文件>         # 撤销未提交的修改
```

## 8. 提交信息对比

| 不推荐 | 推荐 |
| --- | --- |
| `update` | `feat(anime): 增加追番状态筛选` |
| `改了一下` | `fix: 修复刷新子页面 404 的问题` |
| `提交代码` | `docs: 补全部署文档与排错清单` |
| `final final` | `chore: 压缩封面并更新引用路径` |

## 9. 说明

- 功能开发集中在一个下午完成，所以 14 次提交的时间都在同一分钟附近；提交内容与顺序真实反映了开发步骤。
- `dist/` 与 `node_modules/` 已加入 `.gitignore`，仓库只保留源码、文档和静态资源。
- 服务器密码、私钥、备案信息等敏感内容不进入仓库，部署文档中使用占位符。
