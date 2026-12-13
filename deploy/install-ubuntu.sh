#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
site=/etc/nginx/sites-available/personal-site
link=/etc/nginx/sites-enabled/personal-site
default=/etc/nginx/sites-enabled/default
unit=/etc/systemd/system/personal-stats.service
for file in dist/index.html backend/stats.py deploy/nginx.conf deploy/personal-stats.service; do
  test -s "$file" || { echo "缺少 $file"; exit 1; }
done
for pair in "deploy/nginx.conf:$site" "deploy/personal-stats.service:$unit" "backend/stats.py:/opt/personal-stats/stats.py" "dist/index.html:/var/www/personal-site/index.html"; do
  dest=${pair#*:}
  if sudo test -e "$dest" && ! sudo cmp -s "${pair%%:*}" "$dest"; then
    echo "已有不同内容，停止首次安装：$dest"; exit 1
  fi
done
for enabled in /etc/nginx/sites-enabled/*; do
  [[ -e "$enabled" ]] || continue
  if [[ "$enabled" == "$default" && -L "$default" && $(readlink -f "$default") == /etc/nginx/sites-available/default ]]; then continue; fi
  if [[ "$enabled" == "$link" && $(readlink -f "$link") == "$site" ]]; then continue; fi
  echo "已有其他启用的站点，停止首次安装：$enabled"; exit 1
done
sudo install -d -m 755 /opt/personal-stats /var/www/personal-site
sudo python3 -m venv /opt/personal-stats/venv
sudo /opt/personal-stats/venv/bin/python -m pip install gunicorn
sudo install -m 644 backend/stats.py /opt/personal-stats/stats.py
sudo install -m 644 deploy/personal-stats.service "$unit"
sudo systemctl daemon-reload
sudo systemctl enable --now personal-stats
check_stats() {
  curl -fsS --max-time 5 -H 'Content-Type: application/json' --data '{"event":"pulse","visitor":"00000000000000000000000000000000"}' "$1/api/stats" | python3 -c 'import sys,json; assert "online" in json.load(sys.stdin)'
}
for i in {1..10}; do
  if check_stats http://127.0.0.1:8787 2>/dev/null; then break; fi
  sleep 1
done
check_stats http://127.0.0.1:8787
sudo cp -r dist/. /var/www/personal-site/
sudo install -m 644 deploy/nginx.conf "$site"
restore=0
added=0
rollback() {
  if (( added )); then sudo unlink "$link"; fi
  if (( restore )); then sudo ln -s /etc/nginx/sites-available/default "$default"; fi
}
trap rollback ERR
if [[ ! -e "$link" ]]; then sudo ln -s "$site" "$link"; added=1; fi
if [[ -L "$default" && $(readlink -f "$default") == /etc/nginx/sites-available/default ]]; then sudo unlink "$default"; restore=1; fi
sudo nginx -t
sudo systemctl reload nginx
trap - ERR
sleep 1
curl -fsS http://127.0.0.1/home | cmp - dist/index.html
check_stats http://127.0.0.1
echo '部署检查通过：首页和访问统计均已响应。'
