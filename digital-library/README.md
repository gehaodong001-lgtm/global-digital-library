# 图书资源库 · Global Digital Library

一个暗色学术风格的全球图书与开放数字资源搜索 MVP。当前版本已接入三个公开数据服务：

- Open Library Search API：书目元数据与馆藏页面链接。
- Google Books API：书目、封面、预览及官方信息页。
- Gutendex / Project Gutenberg：公版书目及其公开格式链接。

## 本地运行

需要 Node.js 18.17 或更高版本。

```bash
npm install
npm run dev
```

打开 http://localhost:3000。

生产构建：

```bash
npm run build
npm start
```


## 部署到 Vercel

本项目仅为网页端 Next.js 应用。免费部署可获得 `*.vercel.app` 地址。请按 [`VERCEL_DEPLOY.md`](./VERCEL_DEPLOY.md) 将项目推送到 GitHub，再从 Vercel 导入仓库。

注意：当前项目尚未连接持久化数据库，也没有账号、收藏、定时采集或管理后台；Vercel 公网部署不会自动补齐这些功能。

## 当前功能

- 响应式暗色首页、分类入口、热门搜索词。
- 多源并发搜索、统一结果卡片、来源标注。
- 书籍详情弹窗、封面、作者、出版年份、ISBN 等元数据。
- Project Gutenberg 返回的 EPUB/PDF 格式链接可作为公开资源入口。
- Open Library 和 Google Books 结果默认跳转其原始页面/官方信息页。
- 单一数据源故障时保留其他数据源结果。

## 重要的版权与数据说明

此 MVP 采用保守策略：只有 Gutendex 返回的 Project Gutenberg 资源格式才显示为“可直接获取”；其他来源默认显示原始来源入口。上线前仍需根据目标用户所在地、Project Gutenberg 的国家/地区使用限制、具体作品权利状态和各 API 条款复核。不能仅凭“免费阅读”“可预览”或“API 返回下载链接”推断允许本站托管或再分发。

Open Library 和 Google Books 在本项目中仅用于检索元数据，不抓取或镜像受版权保护的文件。当前版本不保存用户搜索历史，也不提供账号、收藏、上传、后台管理或持久化数据库；这些属于后续迭代。

## 下一阶段建议

1. PostgreSQL 书目缓存与去重（ISBN、DOI、规范化标题/作者）。
2. 后台采集任务队列、速率限制、重试和数据源健康监控。
3. 版权/许可字段、来源证据、审核状态及人工复核后台。
4. 增加 Europeana、Crossref、DOAJ 等数据源，并遵循各自 API 与数据许可。
5. 部署、域名、HTTPS、日志、备份和安全策略。

## 目录

```text
app/
  api/search/route.ts  # 服务端多源搜索 API
  globals.css         # 页面样式
  layout.tsx          # 页面元数据与全局布局
  page.tsx            # 搜索首页与结果交互
```

## 分类入口更新

- 首页九个知识分类现在都是可点击按钮。
- 点击分类后会用更具体的中英文检索词调用 `/api/search`，并展示聚合结果。
- 独立 HTML 预览中的分类按钮会展开分类说明，并提供跳转到 Open Library、Google Books、Project Gutenberg 的搜索入口；该独立预览是交互演示，不等同于已部署的实时聚合服务。

## 封面墙与资源获取流程（本次更新）

- 搜索结果默认采用封面墙网格，每条书目展示封面（无可用封面时显示统一占位封面）、书名、作者、来源和获取方式。
- 支持相关度、书名、出版年份排序，以及网格/列表视图切换。
- 点击书目卡片可查看详情；可获取的 Project Gutenberg 公开资源进入本站 `/download` 下载说明页，再由用户前往原始公开资源平台获取文件。
- 其他书目提供原始来源链接，不在本站镜像或托管受版权保护文件。
- 下载说明页对直达下载 URL 做 HTTPS 和主机名白名单校验，目前仅接受 Project Gutenberg 域名。
- 独立 HTML 预览包含示例公开书目的真实封面地址和可点击交互；它是视觉演示，不是线上部署服务。
