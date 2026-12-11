# 部署到 Vercel（免费 `.vercel.app` 地址）

本项目是 Next.js 网页项目，不包含桌面客户端或手机 App。

## 方式 A：GitHub 连接 Vercel（推荐）

1. 登录或注册 GitHub：<https://github.com>。
2. 创建一个新仓库，例如 `global-digital-library`。可以选 Private；不要勾选初始化 README、`.gitignore` 或 License。
3. 解压项目 ZIP。进入解压后的 `digital-library` 文件夹（注意：上传的是这个文件夹**里面的内容**，不是外层 ZIP 文件）。
4. 在电脑安装 Git 后，在该 `digital-library` 文件夹打开终端，依次执行：

   ```bash
   git init
   git add .
   git commit -m "Initial digital library website"
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_NAME/global-digital-library.git
   git push -u origin main
   ```

   将 `YOUR_GITHUB_NAME` 替换成自己的 GitHub 用户名。

5. 打开 <https://vercel.com/new>，选择 Continue with GitHub，并授权 Vercel 访问刚创建的仓库。
6. 在 Import Git Repository 中选择 `global-digital-library`。
7. Framework Preset 应自动识别为 **Next.js**。如果需要填写：
   - Root Directory：`./`
   - Build Command：`npm run build`
   - Install Command：`npm install`
   - Output Directory：保持 Vercel 自动默认值
8. 点击 Deploy。部署成功后，Vercel 会提供一个 `https://项目名.vercel.app` 的公网网址。

## 方式 B：Vercel CLI

需要本机安装 Node.js 和 npm，并能访问网络：

```bash
npm install
npm install --global vercel
vercel login
vercel
vercel --prod
```

按 CLI 提示关联 Vercel 账号和项目。生产部署完成后，终端会显示网址。

## 项目配置

- Framework：Next.js 14
- Node.js：建议 20.x 或更高版本
- 环境变量：当前 MVP 不要求配置环境变量
- 数据库：当前 MVP 尚未接入持久化数据库
- 搜索：搜索请求由 Next.js API Route 转发至公开数据源，因此部署后需要服务端函数正常运行

## 上线前检查

- 等待 Vercel Build 成功后，再打开生成的网址。
- 测试首页、搜索、分类、书籍详情和下载/原始来源跳转。
- 当前下载流程仅展示并链接公开来源；不要把“可预览”或“免费访问”当作允许本站复制、托管或再分发的授权证明。
- 本项目当前不包含账号、收藏、持久化数据库、定时采集任务或管理后台；这些需要后续开发。

## 故障排查

若 Build 失败，请在 Vercel 项目 Deployments 中打开失败部署，复制 Build Logs 的完整错误信息用于排查。不要把 GitHub 密码、Vercel Token 或其他密钥发到聊天中。
