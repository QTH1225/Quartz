---
title: Piclist×Github图床的搭建
draft: true
author: Qin Tianhao
authorLink: https://github.com/QTH1225
description: 使用 PicList 搭配 GitHub 仓库与 jsDelivr CDN 搭建博客图床的配置流程、WebP 压缩设置与 Obsidian 联动注意事项。
published: 2025-01-01
tags:
  - 图床
  - PicList
  - GitHub
---

## 什么是图床

图床是专门用于存放图片并对外提供直链访问的托管服务。写静态博客时，如果把大量高分辨率截图直接放进主内容仓库，会让 Git 仓库体积迅速膨胀；通过图床托管图片后，正文只需保留图片链接（Markdown 写法见 [[markdown-basics|Markdown 写作与扩展语法整理]]），既能加快构建与同步，也方便跨平台复用图片。

> [!NOTE] 使用边界
> 如果图片属于本地知识库或不需要外链分发，直接放入仓库附件目录即可；公开博客的大图与长截图更适合走图床或压缩后存放。

## PicList 图床

一般常见的开源图床工具是 [PicGo](https://picgo.github.io/PicGo-Doc/zh/)，但社区反馈其更新节奏相对偏慢，部分功能需要额外装插件。在群友推荐下，博主选用了基于 PicGo 二次开发的 [PicList](https://piclist.cn/)——内置图片压缩/格式转换、相册管理与更丰富的上传前处理选项，上手更顺手。

## 搭建步骤（写作提纲）

### 1. 准备 GitHub 图床仓库与 Token

1. 在 GitHub 新建一个公开（Public）仓库（例如 `Blog_Figures`），专门存放博客图片；
2. 在 GitHub `Settings -> Developer settings -> Personal access tokens` 生成具有对应仓库写入权限的 Token，并妥善保存。

### 2. 配置 PicList 与 CDN 加速地址

- 仓库名：`用户名/仓库名`，分支名：`main`，存储路径：`img/`；
- 自定义域名示例：`https://cdn.jsdelivr.net/gh/用户名/仓库名`（或配置自有域名反代以提升国内访问稳定性）；
- **上传前处理建议**：开启自动转为 `WebP` 格式与适度压缩，并启用**时间戳重命名**，避免直接把本地绝对路径或中文原文件名编码进 URL。

### 3. 联动 Obsidian 自动上传（待补充截图）

- 在 Obsidian 中安装 `Image Auto Upload Plugin` 插件，将上传服务指向本地运行的 PicList Server；
- 粘贴截图时即可自动压缩上传并回填 Markdown 图片链接（与早期博客工作流 [[obsidian-mizuki|Obsidian×Mizuki 博客发布流程]] 配套使用）。

## Reference

- [PicList 官网](https://piclist.cn/)
- [Kuingsmile/PicList](https://github.com/Kuingsmile/PicList)
- 相关笔记：[[obsidian-mizuki|Obsidian×Mizuki 博客发布流程]]、[[markdown-basics|Markdown 写作与扩展语法整理]]
