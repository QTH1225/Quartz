---
title: Word的排版艺术
draft: true
author: Qin Tianhao
authorLink: https://github.com/QTH1225
description: 你不会还在把Word当成打字工具吧？整理学术与工程文档在 Word 中的字体选择、标点规范、段落样式与公式排版技巧。
published: 2025-11-30
tags:
  - 软件
  - 文档排版
---

## 字体与字号

### 有衬线字体与无衬线字体

- **有衬线字体（Serif）**：笔画末端带有装饰性衬线（如中文宋体、英文 Times New Roman / Charter），长篇打印正文更利于视线横向引导，常见于学位论文与期刊正文。
- **无衬线字体（Sans-Serif）**：笔画简洁均一（如中文黑体/微软雅黑、英文 Arial / Segoe UI），在屏幕显示、各级标题与幻灯片上更清晰利落。

### 等宽字体与非等宽字体

- **等宽字体（Monospace）**：每个字符宽度完全一致，适合代码块、命令输出与对齐表格数据；
- **比例字体（非等宽）**：按字母实际宽度排布，适合常规正文阅读。

### 代码与开发字体

在文档中插入代码片段时，建议选用易区分 `0/O`、`1/l/I` 的等宽字体（如 JetBrains Mono、Cascadia Code、IBM Plex Mono 或 Consolas）。

### 图纸字体

建筑与结构工程图纸有独立的国家制图标准（如长仿宋体与 `gbenor.shx` / `gbcbig.shx` 组合），详见 [[drawing-notes|建筑图绘制笔记]]。

## 全角与半角符号

- 中文正文优先使用中文全角标点（`，。；：（）“”`），英文与公式变量、数字单位优先使用半角符号；
- 中英文混排与数字之间是否留空格（盘古之白）应全文保持统一，可在 Word 段落设置中启用“自动调整中文与西文/数字的间距”，避免手动混敲多余空格。

## 段落与行距

- 正文优先通过**样式**统一控制段前/段后间距与行距（例如 1.25–1.5 倍行距或固定值 20–22 磅），不要靠连续敲回车撑开段距；
- 图表标题与图表本体之间建议勾选“与下段同页”，避免出现图在上一页、图注跑到下一页的断页尴尬。

## 公式字体更换

下载 [LM Math downloads — GUST Web Presence](https://www.gust.org.pl/projects/e-foundry/lm-math/download) 字体，参考 [你的 OFFICE WORD 怎么和 LaTeX 一样 - 知乎](https://zhuanlan.zhihu.com/p/679397084) 调整公式默认字体，并将公式输入设为 Unicode 模式，即可在 Word 原生公式里用空格触发部分 $\LaTeX$ 语法渲染。笔者此前尝试过用 Pandoc 转换以及在 Typora 中设置模板导出，但导出后公式默认仍为 Cambria Math，排版观感不如配置好的 Latin Modern Math（复杂长篇论文也可直接考虑 [[latex-notes|LaTeX]] 或 [[github-latex-in-icm-mcm|美赛 LaTeX 模板]]）。

## 样式设置与常用插件

- **多级列表与样式模板**：将配置好的标题、正文、图注、表注样式保存到 `.dotx` 模板或应用于新文档，后续写大报告能省去大量重复调格式的时间，可参考：[word创建样式以后应用于所有新文件 - CSDN 博客](https://blog.csdn.net/qq_26094173/article/details/131141542)。
- **AxMath 公式插件**：参考 [公式编辑器 AxMath 快捷键设置技巧 - CSDN 博客](https://blog.csdn.net/ZHOU_YONG915/article/details/116292490)，常用快捷键：打开 `Ctrl + Alt + Q`，关闭 `Ctrl + Enter`。
- **文献引用与版本协作**：参考文献管理搭配 [[zotero-plugins|Zotero 插件详细指南]]；多人改稿、版本追溯与返稿合并可使用我自己开发的 [[github-wordgit|WordGit]] 插件。

<!-- 后续可补充：三线表规范设置、题注与交叉引用自动编号、分节符与页眉页脚奇偶页配置 -->
