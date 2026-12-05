---
title: 建立一份文档工程
draft: true
author: Qin Tianhao
authorLink: https://github.com/QTH1225
description: 从零在代码仓库中落地三层文档工程的最小目录结构、维护触发规则与 AI 协作清单。
tags:
  - 文档工程
  - 人工智能
---

在了解 [[01Code/doc-engineering|文档工程介绍与写法]] 之后，接下来看如何在一个真实项目中从零建立一套轻量、可持续维护的文档工程。

## 最小目录结构设计

刚开始不需要把目录拆得太细，先明确三类文件的边界即可：

```text
project/
├── README.md                 # 入口概览：项目定位、快速开始与目录索引
├── AGENTS.md / CLAUDE.md     # 规范层：面向 AI 与开发者的协作边界与命令约定
├── docs/
│   ├── architecture.md       # 成品层：模块职责、接口与核心约束
│   ├── guide.md              # 成品层：面向使用者的安装与操作指南
│   └── templates/            # 规范层：变更记录、ADR 或设计文档模板
└── reports/ 或 docs/adr/      # 过程层：重构记录、技术决策与阶段验证日志
```

## 搭建与维护的四步流程

1. **先写边界，再补细节**：在项目启动或重构前，先明确“哪些文件是唯一事实来源（Single Source of Truth）”，避免同一份配置在多处重复抄写。
2. **约定更新触发条件**：例如，修改 CLI 命令或配置字段时同步更新 `README.md` 与 `docs/guide.md`；做出影响架构的取舍时在过程层补一条简短记录。
3. **让检查自动化**：凡是机器能查的（目录存在性、失效链接、字段格式、构建产物），尽量写成脚本接入检查流程，而不是全靠人工记忆。
4. **定期归档与清理**：任务结束后及时把过程性草稿归档或删除，防止过时信息误导后来的协作者和 AI Agent。

## 结合实际项目复盘（待补充）

<!-- 后续可结合 WordGit、CVBlog 或本博客仓库补充一次真实的重构文档实操案例 -->
- 关联项目：[[github-wordgit|WordGit]]、[[github-cvblog|CVBlog]]
- 延伸阅读：[[harness-engineering|Harness Engineering 全景解读]]、[[claude-code-config|Claude Code 的简易配置]]

## Reference

1. [Linuxdo-我要成为文档高手](https://linux.do/t/topic/1725744)
