---
title: LaTeX|学习笔记-1
draft: true
author: Qin Tianhao
authorLink: https://github.com/QTH1225
description: LaTeX 入门第一篇：核心理念（内容与样式分离）、与 Word 的适用边界、编译链选择及最小文档结构。
published: 2025-10-07
tags:
  - LaTeX
---

## 什么是 $\LaTeX$

$\LaTeX$ 是一套基于 $\TeX$ 的标记式排版系统，核心理念是**内容与样式分离**：作者通过结构化命令描述章节、公式、图表和交叉引用，具体排版规则交给文档类（`.cls`）和宏包统一处理。

相比 Word 等所见即所得软件（详见 [[word-layout|Word 的排版艺术]]），$\LaTeX$ 特别适合公式密集、参考文献多、需要严格模板规范的长文档（如数学建模竞赛论文、学术期刊投稿与科研日记）。

## 最小文档骨架与编译方式

一份支持中文（基于 `ctex` 宏包）的最小 $\LaTeX$ 文档结构如下：

```latex
\documentclass{ctexart}
\usepackage{amsmath}
\usepackage{graphicx}

\title{文档标题}
\author{作者}
\date{\today}

\begin{document}
\maketitle

\section{引言}
行内公式示例：$E = mc^2$。

\end{document}
```

- **英文文档**：常用 `pdflatex` 或 `latexmk -pdf`；
- **中文文档**：推荐使用 `xelatex` 或 `latexmk -xelatex`，可直接调用系统字体并自动处理多次交叉引用与参考文献编译。

## 后续笔记提纲（待补充）

- 本地发行版选型（TeX Live vs MiKTeX）与编辑器配置（VS Code + LaTeX Workshop / Overleaf）
- 常用宏包速查：`amsmath`、`booktabs`（三线表）、`graphicx`、`hyperref`、`biblatex` / `natbib`
- 常见报错排查与最小工作示例（MWE）构造思路（可结合 [[Ask Questions|提问的艺术]]）

## 参考资料与站内延伸

- [Home | Gilles Castel](https://castel.dev/)
- [一份（不太）简短的 LaTeX2e 介绍（lshort-zh-cn）](https://ctan.math.washington.edu/tex-archive/info/lshort/chinese/lshort-zh-cn.pdf)
- 站内模板与效率配置：[[github-latex-in-icm-mcm|美赛 LaTeX 模板]]、[[github-research-diary-template|研究日记 LaTeX 模板]]、[[latex-snippets|LaTeX 中的 Snippets 设置]]
