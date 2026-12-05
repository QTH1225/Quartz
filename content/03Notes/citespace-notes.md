---
title: 文献计量1|CiteSpace使用
draft: true
author: Qin Tianhao
authorLink: https://github.com/QTH1225
description: CiteSpace 文献计量可视化入门流程：数据检索导出、时间切片与剪枝参数设置，以及共现、聚类和突现图谱的基本判读。
tags:
  - 文献计量
  - CiteSpace
---

## 概述

CiteSpace 是陈超美教授开发的文献计量与科学知识图谱可视化工具，常用于在课题开题与文献综述阶段快速梳理某一研究领域的**演进脉络、核心作者/机构、高频主题聚类与研究前沿（突现词）**。

## 标准操作流程（写作提纲）

### 1. 数据检索与导出

- **英文文献（Web of Science Core Collection）**：导出为 `Plain Text File`（包含全记录与引用的参考文献），文件名需按 CiteSpace 要求以 `download_*.txt` 命名。
- **中文文献（CNKI 知网）**：导出 `Refworks` 格式，并在 CiteSpace 的 `Data -> Import/Export -> CNKI` 中转换为 WOS 兼容格式。

### 2. 项目目录与去重

- 按规范建立四个独立目录：`input`、`output`、`data`、`project`；
- 先执行 `Remove Duplicates` 去重，确保后续统计口径准确。

### 3. 核心参数设置

- **Time Slicing**：设置文献起止年份与时间切片（通常为 1 年）；
- **Node Types**：按分析目的勾选 `Author`、`Institution`、`Keyword` 或 `Reference`（共被引）；
- **Selection Criteria**：常用 `g-index`（调节 $k$ 值控制节点数量）或 `Top N`；
- **Pruning（剪枝）**：节点过密时可勾选 `Pathfinder` + `Pruning sliced networks` 简化连线。

### 4. 核心图谱与指标判读

- **聚类评价指标**：一般认为模块度 $Q > 0.3$ 表示聚类结构显著，平均轮廓值 $S > 0.5$ 表示聚类合理（$S > 0.7$ 具有较高信度）；
- **中介中心性（Centrality）**：中心性 $\ge 0.1$ 的节点往往是连接不同研究阶段或子领域的关键枢纽；
- **突现分析（Burstness）**：用于识别某一时期关注度突然上升的关键词或文献，辅助判断研究前沿。

<!-- 后续可结合个人课题（如水泥基储能材料 / 低碳建造）补充实际导出截图与图谱美化技巧 -->

## Reference

- [CiteSpace 官网](https://citespace.podia.com/)
- 相关笔记：[[zotero-plugins|Zotero 插件详细指南]]、[[02Research/index|研究与文献]]
