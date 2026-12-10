# My Fuwari-style Blog

基于 Astro 的静态个人博客，采用 Fuwari 风格的清爽排版，支持 Markdown 文章、暗色模式、个人简介、Giscus 评论/表情回应，以及通过 GitHub API 发布文章的管理页。

## 1. 本地运行

```bash
npm install
npm run dev
```

访问终端显示的本地地址。构建检查：

```bash
npm run build
```

## 2. 部署到 GitHub Pages

1. 在 GitHub 新建一个仓库，例如 `my-blog`。
2. 将本项目全部文件推送到仓库 `main` 分支。
3. 打开仓库 Settings → Pages → Build and deployment，将 Source 设为 **GitHub Actions**。
4. 推送代码后，Actions 会自动构建并发布。
5. 如果仓库名是 `用户名.github.io`，网址为 `https://用户名.github.io/`；普通仓库网址为 `https://用户名.github.io/仓库名/`，工作流会自动设置 base path。

## 3. 个性化配置

编辑 `src/lib/site.ts`：

- `title`：博客名称
- `author`：博主昵称
- `bio`：个人简介
- `avatar`：头像路径（可替换 `public/avatar.svg`）
- `github`：GitHub 主页
- `giscus`：Giscus 配置

## 4. 配置评论和表情回应

1. 将 GitHub 仓库设为 Public。
2. 在仓库 Settings → General 中启用 Discussions。
3. 安装并配置 Giscus：<https://giscus.app/zh-CN>。
4. 将生成的 `repo`、`repoId`、`category`、`categoryId` 填入 `src/lib/site.ts`。
5. 确认 Discussion 分类允许访客参与。Giscus 的 reactions-enabled 已开启；点赞/表情回应依赖 GitHub 账号和 Discussions。

## 5. 管理后台与文章发布

访问网站 `/admin/`：

1. 输入管理码 `cjoier`。
2. 输入仓库名，格式为 `owner/repository`。
3. 输入 GitHub Fine-grained Personal Access Token。
4. Token 仅需对目标仓库授予 **Contents: Read and write** 和 **Metadata: Read-only** 权限。
5. 创建或读取 Markdown 文章，点击“提交到 GitHub”。GitHub Actions 会在提交后自动重新构建网站。

文章保存到 `src/content/blog/<slug>.md`。Frontmatter 示例：

```yaml
---
title: 文章标题
description: 文章摘要
pubDate: 2026-12-10
tags: [算法, C++]
draft: false
pinned: false
---

正文支持标准 Markdown。
```

## 6. 安全说明（请认真阅读）

- 这是纯静态站点，浏览器中的 `cjoier` 只是管理入口口令，不是安全认证；访问者可以从公开 JS 文件中检查到它。不要将其视为保密密码。
- GitHub Token 才是实际写权限凭证。请使用 Fine-grained Token，限制到单一仓库和最小权限；不要使用 classic `repo` 全权限 Token。
- Token 只保存在当前页面的 JavaScript 内存变量中，不写入 localStorage、sessionStorage 或仓库；关闭或刷新页面后需要重新输入。不要在公共电脑使用。
- 管理页源代码和管理口令对所有访客可见。若需要真正隐藏的管理端和强身份认证，应增加 Cloudflare Worker / OAuth 服务端代理；GitHub Pages 本身不能安全保存服务端密钥。
- Giscus 评论和回应由 GitHub Discussions 承载。点赞属于 GitHub 账号的表情回应，不提供匿名、独立的站内计数。

## 7. 当前目录结构

```text
src/
  components/PostCard.astro
  content/blog/welcome.md
  layouts/BaseLayout.astro
  lib/site.ts
  pages/index.astro
  pages/about.astro
  pages/blog/[...slug].astro
  pages/admin/index.astro
  styles/global.css
public/
.github/workflows/deploy.yml
astro.config.mjs
package.json
```
