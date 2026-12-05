---
title: Zotero插件详细指南
draft: true
author: Qin Tianhao
authorLink: https://github.com/QTH1225
description: 基于 Zotero 7 整理常用文献管理插件清单、按场景选型建议，以及 Zotero 联动 Obsidian（ZotLit）的科研文献工作流。
published: 2026-03-09
tags:
  - Zotero
  - 工作流
---

## 概述

Zotero 是目前科研中非常好用的开源文献管理工具。相比直接堆砌十几个插件，建议先结合 [[pc-software|PC 软件推荐]] 里提到的**奥卡姆剃刀原则**，按自己的真实痛点挑选最小够用的组合。下面以 **Zotero 7** 为基准，按使用场景整理我实际装过并觉得好用的插件与配置思路。

## Zotero 7 安装与常用入口

Zotero 7 从旧版 XUL 架构升级为现代架构并支持 64 位版本，打开大体积 PDF 与大型文献库时比 Zotero 6 流畅很多。

**常用链接：**
- [Zotero 官网下载](https://www.zotero.org/)
- [Zotero 中文社区](https://zotero-chinese.com/)（含国内镜像的插件商店与安装文档）
- [PKMer Zotero 文档](https://pkmer.cn/Pkmer-Docs/11-zotero/zotero/)

**插件通用安装方式：**
1. 下载对应 Zotero 7 版本的 `.xpi` 插件安装包（建议先装 **Add-on Market**，后续直接在内置市场里检索更新）；
2. 打开 Zotero → `工具` → `插件` → 右上角齿轮 → `Install Add-on From File...`；
3. 选择 `.xpi` 文件安装并按提示重启 Zotero。

> [!TIP] 兼容性提醒
> 下方标注的版本号为整理本文时的本地记录。Zotero 7 迭代较快，安装前请以各插件 GitHub Releases 或 Zotero 中文社区插件商店的最新支持范围为准。

## 按场景整理的插件清单

### 一、插件管理与基础维护

| 插件 | 核心作用 | 使用建议 |
| --- | --- | --- |
| **Add-on Market** `2.1.1` | 内置中文社区插件市场，支持搜索、安装与一键更新 | **建议第一个装**，省去手动找 `.xpi` 的麻烦 |
| **Zoplicate** `3.0.8` | 跨数据库导入时的重复文献检测与合并 | 定期跑一次扫描，避免同一篇论文引用出两套条目 |
| **Linter for Zotero** `1.24.5` | 检查并批量规范文献元数据（标题大小写、字段缺失等） | 写论文集中插引用前统一清洗一次很省心 |
| **Zotero Attanger** `1.3.5` | 附件重命名、自动归档与路径管理（Zotero 7 时代 ZotFile 的常见替代） | 配合网盘/同步盘管理 PDF 附件时必备 |
| **Del Item with Attachment** `0.4.0` | 删除条目时同步清理关联附件 | Zotero 7 原生回收站逻辑已改善，仅在需要彻底删本地文件时按需启用 |
| **Zotero Better Author** `5.0.0` | 规范中英文作者名显示格式 | 处理中英文混排库或特殊姓名格式时按需启用 |
| **Zotero Debug Bridge** `1.0` | 插件开发与冲突排障日志工具 | 仅开发或排查插件冲突时使用，日常不必常驻 |

### 二、中文文献与外文阅读辅助

| 插件 | 核心作用 | 使用建议 |
| --- | --- | --- |
| **Jasminum（茉莉花）** `1.1.17` | 知网等中文文献元数据抓取、中文 PDF 书签与格式优化 | 读中文学位论文和知网期刊基本必备 |
| **Translate for Zotero** `2.2.18` | 划词翻译 PDF 正文，支持批量翻译标题与摘要 | 读外文文献高频使用，按需配置稳定的翻译服务接口 |
| **Sci-PDF** `1.3.0` | 增强学术 PDF 阅读、图表/参考文献定位与辅助提取 | 视个人阅读习惯选装，注意确认当前 Zotero 7 适配版本 |
| **Zotero Reading List** `1.5.10` | 为文献标记阅读状态（待读 / 在读 / 已读）与优先级 | 适合课题调研期管理几十篇待精读论文的进度 |

### 三、笔记、标注与界面增强

| 插件 | 核心作用 | 使用建议 |
| --- | --- | --- |
| **Better Notes for Zotero** `2.5.1` | 在 Zotero 内部强化 Markdown 笔记、模板与双链组织 | 如果主要在 Zotero 里记笔记很顺手；若主力在 Obsidian，可改用 ZotLit 减少重复维护 |
| **Zotero annotation manage** `0.7.38` | 集中检索与管理 PDF 高亮标注 | 标注量很大、经常跨论文搜句子时很有帮助 |
| **Action and Tags for Zotero** `2.1.1` | 基于规则自动打标签、批量移动与触发动作 | 适合做“导入自动标记待读 / 读完自动换标签”这类轻量自动化 |
| **Ethereal Style** `5.6.2` | 列表视图信息列增强、主题美化与视觉定制 | 注意克制配置项，以看清期刊/影响因子/阅读进度为先 |
| **Ethereal Reference** `1.4.5` | 在侧栏直接预览和定位 PDF 内的参考文献条目 | 顺藤摸瓜追引文时非常省事 |
| **Easier Citation** `0.5.0` | 快捷预览与批量复制/插入引用 | 搭配 Word 或 LaTeX 写论文时按需选用 |

## 我的 Zotero + Obsidian（ZotLit）联动思路

除了在 Zotero 内部管理 PDF 和元数据，我的个人知识库与本博客都以 Obsidian 为核心，因此实际采用的是“**Zotero 管文献 + ZotLit 同步原始笔记 + 公开精读单独整理**”的分层流：

1. **原始采集（Zotero）**：抓取 PDF 与元数据，在 Zotero 阅读器内高亮批注关键数据与图表；
2. **私有文献库（Obsidian + ZotLit）**：通过 ZotLit 模板把文献元数据与摘录同步到仓库内被构建忽略的私有文献目录，用来随时检索和建立双链，不直接对外公开；
3. **公开沉淀（博客 Research）**：围绕具体研究问题把多篇文献的对比、机理或试验方法重新消化整理后，再写进 [[02Research/index|研究与文献]] 公开分享。

<!-- 后续可补充：1) 我的 ZotLit 模板字段说明；2) Zotero 与 Word / LaTeX（BibTeX）引用导出实操截图 -->

## 相关笔记

- [[pc-software|PC 软件推荐]]
- [[obsidian-mizuki|Obsidian×Mizuki 博客发布流程]]
- [[word-layout|Word 的排版艺术]]
- [[citespace-notes|文献计量 1｜CiteSpace 使用]]
