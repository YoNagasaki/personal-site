# 一键部署脚本：本地构建 -> 上传 -> 服务器替换 -> 重载 Nginx
#
# 用法：
#   .\deploy\deploy.ps1 -ServerHost 1.2.3.4 -User ubuntu
#   .\deploy\deploy.ps1 -ServerHost 1.2.3.4 -User ubuntu -SkipBuild
#
# 前提：
#   1. 本地已安装 Node.js 与 OpenSSH 客户端（Windows 10/11 自带）
#   2. 服务器已安装 Nginx，站点目录为 /var/www/personal-site
#   3. 已配置 SSH 登录（密码或密钥）

param(
    [Parameter(Mandatory = $true)]
    [string]$ServerHost,

    [string]$User = "ubuntu",

    [string]$RemotePath = "/var/www/personal-site",

    [int]$Port = 22,

    [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"

if ([string]::IsNullOrWhiteSpace($RemotePath) -or $RemotePath -eq "/") {
    throw "RemotePath 不能为空，也不能是根目录。"
}

if (-not $SkipBuild) {
    Write-Host "==> 构建生产版本" -ForegroundColor Cyan
    npm run build
    if ($LASTEXITCODE -ne 0) {
        throw "构建失败，已中止部署。"
    }
}

if (-not (Test-Path "dist/index.html")) {
    throw "没有找到 dist/index.html，请先执行 npm run build。"
}

$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$remoteTmp = "/tmp/personal-site-$stamp"

Write-Host "==> 上传 dist 到 $User@$ServerHost`:$remoteTmp" -ForegroundColor Cyan
scp -P $Port -r .\dist "${User}@${ServerHost}:$remoteTmp"
if ($LASTEXITCODE -ne 0) {
    throw "上传失败，请检查网络、IP、用户名与 SSH 配置。"
}

Write-Host "==> 替换站点文件并重载 Nginx" -ForegroundColor Cyan
$remoteCommand = "sudo mkdir -p $RemotePath && " +
    "sudo rm -rf $RemotePath/* && " +
    "sudo cp -r $remoteTmp/* $RemotePath/ && " +
    "rm -rf $remoteTmp && " +
    "sudo nginx -t && " +
    "sudo systemctl reload nginx"

ssh -p $Port "${User}@${ServerHost}" $remoteCommand
if ($LASTEXITCODE -ne 0) {
    throw "服务器端替换或重载失败，请登录服务器查看 nginx 错误日志。"
}

Write-Host ""
Write-Host "部署完成：http://$ServerHost/" -ForegroundColor Green
Write-Host "如果配置了域名，请访问你的域名并强制刷新（Ctrl + F5）。"
