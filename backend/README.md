# 博客反馈 API

使用 Django 5.2、Django Ninja 和 SQLite。需要 Python 3.10+ 和 uv。

## 本地开发

在 `backend/` 下执行：

```sh
uv sync --frozen
uv run --frozen manage.py migrate
DJANGO_DEBUG=1 uv run --frozen run_server.py
```

另开终端在 `frontend/` 运行 `pnpm dev`，打开 `http://localhost:5173/#/feedback`。
交互文档位于 `http://127.0.0.1:8000/api/docs`（仅开启调试时）。
运行 `uv run --frozen manage.py test` 使用独立测试数据库。

## 接口

- `POST /api/feedback/`：请求头 `Content-Type: application/json`，正文例如
  `{"content":"想学如何部署 React 和 Django"}`。去掉首尾空白后限 1–500 个字符。
  成功返回 `201` 和包含 `id`、`content`、`created_at` 的反馈。输入校验失败返回 `422`。
- `GET /api/feedback/?page=1`：返回 `items`、`total`、`page`、`page_count`。
  按提交时间倒序，每页 10 条，时间相同时按 ID 倒序。页码从 1 开始，超过末页时返回末页。

## 部署注意事项

- 设置 `DJANGO_SECRET_KEY`（独立的随机密钥）和 `DJANGO_ALLOWED_HOSTS`（逗号分隔的域名或 IP，不含协议和端口）。
  不要启用 `DJANGO_DEBUG`。使用内置的 uvicorn 启动脚本运行 ASGI 服务，不要使用 `runserver`：

  ```sh
  DJANGO_SECRET_KEY="替换成随机密钥" \
  DJANGO_ALLOWED_HOSTS="your-domain-or-ip,127.0.0.1,localhost" \
  uv run --frozen run_server.py
  ```
- HTTPS 站点需将 `/api/` 同源反代到后端，保留路径前缀和原始 `Host`。例如 Nginx 的站点配置中：

  ```nginx
  location /api/ {
      proxy_pass http://127.0.0.1:8000;
      proxy_set_header Host $host;
      proxy_set_header X-Forwarded-Proto $scheme;
  }
  ```

- 数据存放在 `backend/db.sqlite3`，不进 Git。部署时保留数据库、保证其目录可写并定期备份。
  静态网站根目录只指向 `frontend/dist/`，不要公开后端目录。
- 反馈匿名提交、立即公开。面向公网时建议在反向代理上限制提交频率，并提醒用户不要提交个人信息。
