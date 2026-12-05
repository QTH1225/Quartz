---
title: Harness Engineering 全景解读
draft: true
author: Qin Tianhao
authorLink: https://github.com/QTH1225
description: 围绕 AI Agent 时代的 Harness Engineering（约束与反馈工程）整理资料入口、核心要素与文档工程的衔接思路。
published: 2026-11-08
tags:
  - 人工智能
  - 文档工程
---

## 相关文档

- [📄Harness Engineering 全景解读与程序员心理认知准备](../Attachments/01Code/Harness%20Engineering%20%E5%85%A8%E6%99%AF%E8%A7%A3%E8%AF%BB%E4%B8%8E%E7%A8%8B%E5%BA%8F%E5%91%98%E5%BF%83%E7%90%86%E8%AE%A4%E7%9F%A5%E5%87%86%E5%A4%87.pdf)

## 什么是 Harness Engineering

在 AI 编程从“单轮补全”转向“自主 Agent 执行”之后，决定产出上限的往往不再只是单次提示词技巧（Prompt Engineering），而是围绕模型搭建的整套**运行脚手架与反馈护栏（Harness）**——让模型在明确边界内读写代码、运行测试、根据真实报错自我修正，而不是凭空猜测。

## 核心构成要素（笔记提纲）

- **上下文与规范入口**：精简且结构化的项目文档（与 [[doc-engineering|文档工程介绍与写法]]、[[doc-project|建立一份文档工程]] 直接衔接），让 Agent 在开始前快速定位规则与模块职责。
- **确定性验证回路**：类型检查、单元测试、Linter、链接审计等自动检查工具，用客观信号替代“人肉盯梢”。
- **工具与环境边界**：沙箱权限、工具集裁剪、长任务的任务分解与状态持久化。
- **人的角色转变**：从“逐行手写每一段样板代码”转向“定义问题边界、设计验收标准、审核关键决策与架构质量”。

## 个人实践与思考（待补充）

<!-- 后续可结合自己使用 Claude Code / Codex 开发 WordGit、CVBlog 或维护 Quartz 博客的真实踩坑记录展开 -->
- 工具实践参考：[[claude-code-config|Claude Code 的简易配置]]
- 现象反思参考：[[reflections-on-the-ai-era|AI 时代的思考]]

## Reference

1. [Linuxdo-我要成为文档高手](https://linux.do/t/topic/1725744)
2. [知乎-# Harness Engineering 深度解析：AI Agent 时代的工程范式革命](https://zhuanlan.zhihu.com/p/2014014859164026634)
