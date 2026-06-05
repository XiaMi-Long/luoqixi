# 洛琪希视觉叙事页部署记录

## 部署概览

- 部署日期：2026-06-05
- 本地项目：`D:\roxy-migurdia-archive`
- 部署分支：`visual-storytelling-v2`
- 线上地址：`http://111.231.115.181:3307/`
- 服务端口：`3307/tcp`
- 站点类型：Vite + React + TypeScript 静态构建

## 服务器信息

- 主机：`111.231.115.181`
- SSH：`root@111.231.115.181:22`
- 系统：OpenCloudOS
- Web 服务：Nginx
- Nginx 主配置：`/www/server/nginx/conf/nginx.conf`
- 站点配置：`/www/server/panel/vhost/nginx/roxy-migurdia-archive.conf`

> 注意：服务器登录密码不应写入项目文件或 Git 仓库。

## 端口选择

最初计划使用 `3306`，但服务器上该端口已被 MariaDB 占用：

```text
0.0.0.0:3306 -> mariadbd
```

为了避免影响数据库服务，本次改用 `3307` 部署网页。服务器本机防火墙未阻断该端口，公网访问需要在腾讯云安全组放行 `3307/tcp`。

## 构建与上传

本地构建命令：

```bash
npm run build
```

构建产物目录：

```text
D:\roxy-migurdia-archive\dist
```

上传时将 `dist` 打包为临时压缩包：

```text
roxy-migurdia-archive-dist.tgz
```

服务器临时路径：

```text
/tmp/roxy-migurdia-archive-dist.tgz
```

## 服务器目录结构

站点使用 release/current 结构，便于后续回滚：

```text
/www/wwwroot/roxy-migurdia-archive/
  current -> releases/20260605102950
  releases/
    20260605102950/
      index.html
      assets/
```

当前线上 release：

```text
/www/wwwroot/roxy-migurdia-archive/releases/20260605102950
```

## Nginx 配置

站点配置文件：

```text
/www/server/panel/vhost/nginx/roxy-migurdia-archive.conf
```

核心配置：

```nginx
server {
    listen 3307;
    server_name 111.231.115.181;

    root /www/wwwroot/roxy-migurdia-archive/current;
    index index.html;

    access_log /www/wwwlogs/roxy-migurdia-archive.access.log;
    error_log /www/wwwlogs/roxy-migurdia-archive.error.log;

    location /assets/ {
        try_files $uri =404;
        add_header Cache-Control "public, max-age=31536000, immutable" always;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~ /\. {
        deny all;
    }
}
```

配置验证与重载：

```bash
nginx -t
nginx -s reload
```

## 公网放行

腾讯云安全组已放行：

```text
协议：TCP
端口：3307
来源：0.0.0.0/0
```

如果需要 IPv6 访问，应额外放行：

```text
来源：::/0
```

## 验收结果

外网访问检查：

```bash
curl -I http://111.231.115.181:3307/
```

结果：

```text
HTTP/1.1 200 OK
Server: nginx
Content-Type: text/html
```

浏览器检查结果：

```text
页面标题：洛琪希·米格路迪亚角色档案
图片数量：9
坏图数量：0
章节数量：10
页面高度：7948px
```

线上截图：

```text
D:\roxy-migurdia-archive\qa\deploy\online-3307-home.png
```

## 后续更新流程

1. 在本地更新页面代码或素材。
2. 执行生产构建：

```bash
npm run build
```

3. 将 `dist` 打包并上传到服务器 `/tmp`。
4. 在服务器新建 release 目录并解压。
5. 将 `current` 软链接切换到新的 release。
6. 执行：

```bash
nginx -t
nginx -s reload
```

7. 访问 `http://111.231.115.181:3307/` 验收。

## 回滚方法

查看已有 release：

```bash
ls -la /www/wwwroot/roxy-migurdia-archive/releases
```

切回指定 release：

```bash
ln -sfn /www/wwwroot/roxy-migurdia-archive/releases/<release-name> /www/wwwroot/roxy-migurdia-archive/current
nginx -t
nginx -s reload
```

回滚后重新访问线上地址确认页面正常。
