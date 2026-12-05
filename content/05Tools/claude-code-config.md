---
title: Claude Code的简易配置
draft: true
author: Qin Tianhao
authorLink: https://github.com/QTH1225
description: Claude Code 的快速初始化、常用配置思路（含 zcf 辅助工具）、项目规范文件与日常使用提纲。
published: 2025-01-01
tags:
  - 工具
  - 人工智能
---

## 环境准备与快速初始化

- 基础依赖：Node.js、Git 以及终端环境（Windows 终端美化与常用工具见 [[terminal-config|Windows 终端的配置]]）。
- 辅助初始化工具：[UfoMiao/zcf](https://github.com/UfoMiao/zcf)（Zero-Config Code Flow，可用于快速生成常用工作流、命令模板与基础配置）。

## 推荐配置清单（写作提纲）

### 1. 项目级规范文件（`CLAUDE.md`）

- 写清仓库目录结构、常用构建/测试命令以及不可随意改动的约束边界（思路与 [[doc-engineering|文档工程介绍与写法]]、[[doc-project|建立一份文档工程]] 一致）；
- 保持精简，把高频踩坑点沉淀进去，避免塞入冗长过时的历史记录。

### 2. 权限边界与 MCP 扩展

- 按需配置只读命令白名单，降低日常排查时的重复确认成本，同时对破坏性命令保持人工把关；
- 仅接入真正高频使用的 MCP Server，避免工具过多挤占上下文（呼应 [[pc-software|PC 软件推荐]] 的奥卡姆剃刀原则）。

### 3. 日常协作技巧（待补充个人实操）

- 用 `/compact`、清晰的阶段目标与自动化验证命令控制上下文质量；
- 结合 [[harness-engineering|Harness Engineering 全景解读]]，优先用测试与检查脚本验证改动。

<!-- 后续可补充本机实际配置片段、常用斜杠命令与踩坑记录 -->

## Reference

- [UfoMiao/zcf](https://github.com/UfoMiao/zcf)
- [Claude Code 官方文档](https://docs.anthropic.com/en/docs/claude-code/overview)
- 相关笔记：[[harness-engineering|Harness Engineering 全景解读]]、[[doc-engineering|文档工程介绍与写法]]、[[terminal-config|Windows 终端的配置]]
