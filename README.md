<div align="center">
    <h1>My Fuwari-style Blog</h1>
    <p>基于 Astro 的静态个人博客，Fuwari 风格排版，支持毛玻璃主题色、Markdown 扩展语法与 Giscus 评论。</p>
    <p>
        <img src="https://img.shields.io/badge/astro-5-ff5d01?logo=astro&logoColor=white" alt="Astro 5"/>
        <img src="https://img.shields.io/github/last-commit/dengmuyang/dengmuyang.github.io" alt="最后提交"/>
        <img src="https://img.shields.io/github/actions/workflow/status/dengmuyang/dengmuyang.github.io/deploy.yml" alt="构建状态"/>
    </p>
    <p><a href="https://dengmuyang.github.io/">在线预览</a> · <a href="https://dengmuyang.github.io/help">使用文档</a></p>
</div>

## 项目描述

这是一个用 [Astro](https://astro.build/) 构建的个人博客模板，排版参考 [Fuwari](https://github.com/saicaca/fuwari)，页面采用毛玻璃卡片与可自定义主题色。文章用 Markdown 撰写，额外支持[洛谷扩展语法](https://help.luogu.com.cn/rules/academic/handbook/markdown)（折叠框、表格合并、B 站视频等）和 VS Code 预览支持的数学公式、Mermaid 图表。评论区由 Giscus（GitHub Discussions）提供支持。

## 功能特性

- **毛玻璃 + 可自定义主题色：** 访客可在六个预设色或任意色相之间切换，选择保存在本地浏览器。
- **深色模式：** 跟随系统或手动切换，首屏渲染前应用，不会闪白。
- **标签筛选与置顶：** 首页按标签筛选文章，重要文章可以置顶。
- **丰富的 Markdown 语法：** GitHub 提示框、数学公式（KaTeX）、Mermaid 图表、洛谷风格折叠框/表格合并/B 站视频等，完整列表见 [`/help`](https://dengmuyang.github.io/help)。
- **评论与表情回应：** 基于 Giscus，使用 GitHub 账号登录。
- **网站推荐页：** [`/links`](https://dengmuyang.github.io/links) 收录平时常逛的网站，分类维护，方便持续更新。
- **响应式设计：** 移动端自动变为单栏布局。

## 快速开始

```bash
npm install
npm run dev     # 启动本地预览
npm run build   # 类型检查 + 构建，和线上流程一致
```

## 部署到 GitHub Pages

1. 新建一个 GitHub 仓库（例如 `用户名.github.io`），把项目文件推送到 `main` 分支。
2. 仓库 Settings → Pages → Build and deployment，Source 选 **GitHub Actions**。
3. 推送后 Actions 会自动构建并发布；仓库名是 `用户名.github.io` 时网址为根路径，普通仓库名则带 `/仓库名/` 前缀，工作流会自动处理 base path。

## 个性化配置

编辑 [`src/lib/site.ts`](src/lib/site.ts)：`title` / `subtitle` / `description` 站点文案，`author` / `bio` / `avatar` / `github` / `email` 个人资料，`giscus` 评论区配置。默认主题色在 [`src/styles/global.css`](src/styles/global.css) 顶部的 `--hue` 变量。详细说明见站内 [`/help`](https://dengmuyang.github.io/help) 的作者指南。

## 配置评论区

1. 仓库设为 Public，Settings → General 中启用 Discussions。
2. 用 [giscus.app](https://giscus.app/zh-CN) 生成配置，把 `repo`、`repoId`、`category`、`categoryId` 填进 `site.ts` 的 `giscus` 字段。

## 发布文章

在 `src/content/blog/` 下新建一个 `.md` 文件（文件名即网址 slug），写好 frontmatter 后提交推送到 `main`，Actions 会自动构建部署。字段说明、Markdown 语法速查表见 [`/help`](https://dengmuyang.github.io/help) 的作者指南，或直接看 [`markdown-guide.md`](src/content/blog/markdown-guide.md) 这篇可渲染的示例文章。

```yaml
---
title: 文章标题
description: 文章摘要
pubDate: 2026-12-14
tags: [随笔]
pinned: false
draft: false
---
```

## 项目结构

```
src/
├── components/   # 导航、文章卡片、Mermaid 渲染等组件
├── content/blog/ # 所有文章（Markdown）
├── layouts/      # 页面骨架
├── lib/          # site.ts 站点配置、links.ts 推荐网站数据
├── pages/        # 首页、关于、帮助、网站推荐、文章详情页
├── plugins/      # 洛谷 Markdown 扩展语法的 remark/rehype 插件
└── styles/       # 全局样式（主题变量、毛玻璃、卡片）
```

## 鸣谢

- [Fuwari](https://github.com/saicaca/fuwari) —— 本项目的排版灵感来源
- [Luogu Saver](https://github.com/laikit-dev/luogu-saver) —— 本 README 的排版参考
