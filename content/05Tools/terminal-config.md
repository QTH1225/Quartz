---
title: Windows终端的配置
draft: true
author: Qin Tianhao
authorLink: https://github.com/QTH1225
description: Windows Terminal 下常用命令行效率增强工具（Clink、Oh My Posh、bat、fzf）与 LazyVim 依赖安装速查。
published: 2025-01-01
tags:
  - 终端
  - 系统配置
---

本篇整理 Windows 下终端环境（Windows Terminal + PowerShell / CMD）中提升日常效率的核心工具，延续 [[pc-software|PC 软件推荐]] 里的美化原则：**只保留真正提升效率的功能增强，不做分散注意力的过度装饰**。

## 常用终端增强工具（写作提纲）

| 工具 | 作用 | 项目入口 |
| --- | --- | --- |
| **Clink** | 为传统 `cmd.exe` 提供类似 Bash 的自动补全、历史检索与语法高亮 | [chrisant996/clink](https://github.com/chrisant996/clink) |
| **Oh My Posh** | 跨 Shell 的提示符美化引擎，可清晰展示当前目录、Git 分支与执行状态（需搭配 Nerd Font 字体） | [ohmyposh.dev](https://ohmyposh.dev/) |
| **bat** | 带语法高亮、行号与 Git 变更标记的 `cat` 替代品 | [sharkdp/bat](https://github.com/sharkdp/bat) |
| **fzf** | 命令行模糊搜索神器，配合历史记录与文件检索极快（Linux 用法见 [初识 Linux](./linux-setup.md)） | [junegunn/fzf](https://github.com/junegunn/fzf) |

<!-- 后续可补充：1) PowerShell `$PROFILE` 初始化配置片段与 PSReadLine 预测补全；2) Oh My Posh 主题与 Nerd Font 字体设置；3) Linux 下 zsh + 插件对比 -->

## LazyVim 缺少的依赖安装

在 Windows 上初次配置 [LazyVim](https://www.lazyvim.org/) 时，Tree-sitter 编译与部分 LSP 插件常依赖 Node.js 与 C 编译器，可直接通过 `winget` 安装：

缺少 Node.js：
```powershell
winget install OpenJS.NodeJS
```

缺少 C 编译器（GCC / MinGW）：
```powershell
winget install --id=BrechtSanders.WinLibs.POSIX.UCRT -e
```

## 相关笔记

- [[pc-software|PC 软件推荐]]
- [[linux-setup|初识 Linux]]
- [[claude-code-config|Claude Code 的简易配置]]
