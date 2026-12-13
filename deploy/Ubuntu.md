# Ubuntu Server 24.04 LTS 64 位部署指南

适用于单站点、系统自带 Nginx 目录布局。先确认重装后的公网地址和登录用户。如果需要保留旧统计，请先找回重装前的数据库备份。以下步骤不会从前端文件重建历史访问量。

## 1. 在 Windows 项目根目录构建并上传

将下面的用户名和地址换成腾讯云控制台显示的值。上传到登录用户的主目录，服务器无需安装 Node.js。

```powershell
$remote = 'ubuntu@你的公网IP'
npm run build
if ($LASTEXITCODE -ne 0) { throw '构建失败' }
ssh $remote 'mkdir -p ~/personal-upload'
scp -r ./dist ./backend/stats.py ./deploy/nginx.conf ./deploy/personal-stats.service "${remote}:personal-upload/"
```

## 2. 在 Ubuntu 服务器终端安装服务

```bash
cd ~/personal-upload
sudo apt update
sudo apt install -y nginx python3 python3-venv
sudo install -d -m 755 /var/www/personal-site /opt/personal-stats
sudo cp -r dist/. /var/www/personal-site/
sudo install -m 644 stats.py /opt/personal-stats/stats.py
sudo python3 -m venv /opt/personal-stats/venv
sudo /opt/personal-stats/venv/bin/python -m pip install gunicorn
sudo install -m 644 personal-stats.service /etc/systemd/system/personal-stats.service
sudo systemctl daemon-reload
sudo systemctl enable --now personal-stats
sudo systemctl status personal-stats --no-pager
```

服务仅监听 `127.0.0.1:8787`，无需向公网开放 8787。首次访问后数据库位于 `/var/lib/personal-stats/stats.sqlite3`。已有备份时，先停止服务，确认数据库路径及归属，恢复备份后再启动。不要上传本机测试数据库。后续更新 `stats.py` 后运行 `sudo systemctl restart personal-stats`。

## 3. 配置 Nginx

以下命令仅适用于全新安装、没有其他站点的服务器。先确认 `default` 是发行版默认站点的软链接。若已有域名、证书或面板配置，跳过这个命令块，只将 `nginx.conf` 中的 `limit_req_zone` 放入 `http` 作用域一次，并将 `location = /api/stats` 合并到实际提供网页的 `server` 中，保留现有域名和证书。

```bash
cd ~/personal-upload
sudo install -m 644 nginx.conf /etc/nginx/sites-available/personal-site
sudo ln -s /etc/nginx/sites-available/personal-site /etc/nginx/sites-enabled/personal-site
if [ "$(readlink -f /etc/nginx/sites-enabled/default)" = /etc/nginx/sites-available/default ] && [ -L /etc/nginx/sites-enabled/default ]; then
  sudo unlink /etc/nginx/sites-enabled/default
fi
```

检查并加载配置。访问 HTTP 需要允许 TCP 80，配置 HTTPS 后还需要 TCP 443。

```bash
sudo nginx -t && sudo systemctl enable --now nginx && sudo systemctl reload nginx
systemctl is-active nginx personal-stats
```

## 4. 验证

打开 `http://你的公网IP/home`，同一浏览器刷新两次，应看到访问量增加、访客数不变。打开 `/tools` 测试工具。若统计显示 `—`，检查 `sudo journalctl -u personal-stats -n 30 --no-pager` 与 Nginx 错误日志。站点其他功能不依赖统计服务。

## 数据口径

- 首页卡片和页脚公开汇总数，不提供用户查询接口。按北京时间自然日统计，近 7 / 30 天含今天。累计量从服务接入开始，已运行天数按 `src/data/site.json` 的首版日期算，可改为实际首发日。
- 首次进入网站、刷新和切换页面路径各计一次访问；欢迎页和首页是两个路径。浏览器使用 `localStorage` 中的随机值区分访客。数据库只存标识的哈希、最后访问日、最后活跃时间和按日汇总的事件数。不保存完整 IP、浏览路径、文件名或输入内容；其他网页的常规 Nginx 日志独立管理。
- 访客数为窗口内访问过的不同浏览器估算，换浏览器、清空存储会重复计数。页面可见时约每 90 秒更新活跃时间，最近 5 分钟活跃算在线，心跳不增加访问量。未登录的公开计数可能受自动访问影响，不用于计费。
- 每次进入工具详情后首次与控件交互计一次；启动一局游戏或重开计一次。排行按次数显示前三。工具或游戏 ID 变化时同步更新 `backend/stats.py` 的允许列表。

## 本机检查

项目根目录运行 `python -m unittest discover backend`。两个终端分别运行 `python backend/stats.py` 与 `npm run dev`。开发用 WSGI 服务只供本机测试，不要在生产环境直接对公网运行。Vite 自动将 `/api/stats` 代理到本机 8787。
