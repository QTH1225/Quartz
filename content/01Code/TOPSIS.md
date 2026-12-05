---
title: 评价模型|优劣解距离法
draft: true
author: Qin Tianhao
authorLink: https://github.com/QTH1225
description: 多目标综合评价常用方法 TOPSIS（优劣解距离法）的指标正向化、标准化、正负理想解距离与加权扩展整理。
tags:
  - 数学建模
  - 评价模型
---

## 核心思想

TOPSIS（Technique for Order Preference by Similarity to an Ideal Solution，优劣解距离法）通过构造所有评价对象的**正理想解**（各指标最优值组合）与**负理想解**（各指标最劣值组合），计算每个方案到两者的距离，以“越接近正理想解、越远离负理想解”为准则进行排序。

## 建模步骤

1. **指标正向化**（将所有指标统一为“越大越好”的极大型指标）：
   - **极大型**：无需转换；
   - **极小型**：$x' = \max(x) - x$（或 $1/x$）；
   - **中间型**（越接近最佳值 $x_{\text{best}}$ 越好）：$M = \max |x_i - x_{\text{best}}|$，$x' = 1 - \frac{|x - x_{\text{best}}|}{M}$；
   - **区间型**（落在 $[a, b]$ 内最佳）：按偏离区间边界的距离线性折减至 $[0, 1]$。
2. **矩阵标准化（消除量纲）**：
   $$z_{ij} = \frac{x'_{ij}}{\sqrt{\sum_{i=1}^{m} (x'_{ij})^{2}}}$$
3. **确定正理想解 $Z^{+}$ 与负理想解 $Z^{-}$**：
   $$Z^{+}_{j} = \max_{i} z_{ij}, \qquad Z^{-}_{j} = \min_{i} z_{ij}$$
4. **计算加权欧氏距离与相对贴近度**（未赋权时取等权 $w_j = 1/n$，赋权时可接入 [[Entropy Weight Method|熵权法]] 或 [[Analytic Hierarchy Process|层次分析法]]）：
   $$D_{i}^{+} = \sqrt{\sum_{j=1}^{n} w_{j}(Z^{+}_{j} - z_{ij})^{2}}, \qquad D_{i}^{-} = \sqrt{\sum_{j=1}^{n} w_{j}(Z^{-}_{j} - z_{ij})^{2}}$$
   $$C_{i} = \frac{D_{i}^{-}}{D_{i}^{+} + D_{i}^{-}} \quad (0 \le C_{i} \le 1)$$
   $C_i$ 越大表示第 $i$ 个评价对象综合表现越优。

## 常见问题与改进方向

- **逆序现象**：增删备选方案后，正负理想解可能变化，从而改变原有相对排序。
- **经典组合**：`熵权法 + TOPSIS`（纯客观）或 `AHP + 熵权法 + TOPSIS`（主客观结合）在数学建模综合评价题中非常常见。

## 代码实现（待补充）

<!-- 后续可补充 MATLAB / Python 完整实现与结果可视化示例 -->

## Reference

- Hwang, C. L., & Yoon, K. *Multiple Attribute Decision Making: Methods and Applications* (1981).
- 相关笔记：[[Entropy Weight Method|权重算法｜熵权法]]、[[Analytic Hierarchy Process|评价模型｜层次分析法]]、[[Fuzzy Synthetic Evaluation Model|评价模型｜模糊综合评价]]
