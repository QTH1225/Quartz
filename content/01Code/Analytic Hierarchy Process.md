---
title: 评价模型|层次分析法
draft: true
author: Qin Tianhao
authorLink: https://github.com/QTH1225
description: 数学建模常用主观赋权与评价方法——层次分析法（AHP）的建模步骤、1-9 标度判断矩阵、一致性检验与注意事项。
tags:
  - 数学建模
  - 评价模型
---

## 适用场景与核心思想

层次分析法（Analytic Hierarchy Process，AHP）是一种将复杂决策问题分解为**目标层—准则层—方案层**的多准则主观赋权方法，适合缺少客观历史数据、需要依赖专家经验或定性判断确定指标权重的评价问题。

## 建模步骤

1. **建立递阶层次结构**：明确总目标、评价准则（一级/二级指标）及备选方案。
2. **构造两两比较判断矩阵**：按 Saaty 的 **1–9 标度法**对同一层元素两两比较重要性，得到正互反矩阵 $A = (a_{ij})_{n \times n}$，满足 $a_{ii} = 1$、$a_{ji} = 1 / a_{ij}$。
3. **计算权重向量**：常用方法包括算术平均法、几何平均法与特征值法（求最大特征值 $\lambda_{\max}$ 对应的归一化特征向量）。
4. **一致性检验**：
   - 计算一致性指标：
     $$CI = \frac{\lambda_{\max} - n}{n - 1}$$
   - 查表获取同阶平均随机一致性指标 $RI$，计算一致性比例：
     $$CR = \frac{CI}{RI}$$
   - 当 $CR < 0.1$ 时认为判断矩阵具有满意的一致性；否则需重新调整两两比较标度。

## 优缺点与常见组合

- **优点**：思路直观、逻辑清晰，适合小规模指标体系（一般单层指标不宜超过 9 个）。
- **局限**：主观性强，指标过多时难以通过一致性检验。
- **常见改进**：与客观赋权方法 [[Entropy Weight Method|熵权法]] 结合做主客观组合赋权，再接入 [[TOPSIS|优劣解距离法]] 或 [[Fuzzy Synthetic Evaluation Model|模糊综合评价]] 完成综合排序。

## 代码实现（待补充）

<!-- 后续可补充 MATLAB / Python 实现脚本与典型数模真题示例 -->

## Reference

- Saaty, T. L. *The Analytic Hierarchy Process* (1980).
- 相关笔记：[[Entropy Weight Method|权重算法｜熵权法]]、[[TOPSIS|评价模型｜优劣解距离法]]、[[Fuzzy Synthetic Evaluation Model|评价模型｜模糊综合评价]]、[[reflections-on-the-ai-era|AI 时代的思考]]
