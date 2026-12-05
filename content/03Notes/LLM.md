---
title: 阅读笔记|大语言模型初步
draft: true
author: Qin Tianhao
authorLink: https://github.com/QTH1225
description: 大语言模型（LLM）入门阅读提纲：分词与嵌入、Transformer 核心架构、预训练到对齐的训练阶段及常见应用范式。
tags:
  - 阅读笔记
  - 人工智能
---

## 核心概念框架（阅读提纲）

### 1. 文本如何进入模型

- **Tokenization（分词）**：BPE / WordPiece 等子词切分方式，以及为什么中英文 Token 消耗比例不同；
- **Embedding 与位置编码**：把离散 Token 映射为稠密向量，并通过位置编码（如 RoPE）保留词序信息。

### 2. Transformer 核心直觉

- **自注意力机制（Self-Attention）**：通过 Query / Key / Value 计算上下文中不同位置之间的相关性权重；
- **Decoder-Only 自回归生成**：现代主流 LLM 的本质仍是“在给定前文的条件下预测下一个 Token 的概率分布”。

### 3. 训练的三个主要阶段

1. **预训练（Pre-training）**：在海量无标注语料上做下一个词预测，习得语言规律与世界知识；
2. **指令微调（SFT）**：用高质量问答/对话样本教模型遵循用户指令；
3. **偏好对齐（RLHF / DPO 等）**：让输出更有帮助、诚实并符合安全边界（以及面向复杂任务的强化学习推理训练）。

### 4. 推理与应用常见术语

- **上下文窗口（Context Window）** 与 **采样参数**（`Temperature`、`Top-p`）；
- **RAG（检索增强生成）**：外挂知识库以缓解幻觉与知识过时；
- **Tool Calling / Agent**：让模型调用外部工具并在反馈循环中完成多步任务（延伸见 [[harness-engineering|Harness Engineering 全景解读]]）。

<!-- 后续可按精读进度补充个人理解、图解以及在科研/工程场景的使用体会 -->

## Reference

- [三万字长文：大语言模型从零入门](https://mp.weixin.qq.com/s/j5b3OokW552SM3iNLMoXkQ)
- 相关笔记：[[reflections-on-the-ai-era|AI 时代的思考]]、[[Signs of AI writing|AI 写作的迹象]]、[[harness-engineering|Harness Engineering 全景解读]]