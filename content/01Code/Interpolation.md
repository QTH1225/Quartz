---
title: 插值算法汇总
draft: true
author: Qin Tianhao
authorLink: https://github.com/QTH1225
description: 汇总数学建模与工程数据处理中常用的一维、二维插值算法特点、适用场景、龙格现象与 MATLAB/Python 实现入口。
tags:
  - 数学建模
  - 数值计算
---

## 插值与拟合的区别

- **插值（Interpolation）**：构造的函数必须**严格经过**所有已知离散样本点，常用于缺失数据补全、查表加密或光滑曲线重建（前提是数据噪声较小）。
- **拟合（Fitting）**：不要求经过每个观测点，而是使整体误差（如最小二乘）最小，适合含测量噪声的试验数据建模。

## 常见一维插值算法对比

| 方法 | 核心特点 | 优点 | 局限与注意 |
| --- | --- | --- | --- |
| **最近邻 / 分段线性插值** | 区间内常数或直线连接 | 计算极快、不会过冲 | 节点处不光滑（一阶导数不连续） |
| **拉格朗日 / 牛顿插值** | 构造单一高次多项式 | 理论简洁、低次精度高 | 节点数多且等距分布时易出现**龙格现象**（端点剧烈震荡） |
| **分段三次埃尔米特（PCHIP）** | 分段三次多项式，保持局部单调性 | **保形、不产生虚假过冲**，适合单调物理量 | 二阶导数不连续 |
| **三次样条插值（Spline）** | 分段三次多项式，满足二阶导数连续 | 曲线最光滑、整体精度高 | 数据突变处可能出现轻微过冲 |

## 二维与散点插值（写作提纲）

- **规则网格插值**：双线性插值、双三次插值（如地形高程、温度场/应力场网格加密）。
- **非结构化散点插值**：三角剖分线性插值（Delaunay）、反距离加权（IDW）、径向基函数（RBF）与克里金插值（Kriging）。

## 常用实现入口

- **MATLAB**：`interp1`（一维，支持 `'linear'` / `'pchip'` / `'spline'`）、`interp2`（规则二维）、`griddata` / `scatteredInterpolant`（散点二维）。
- **Python (`scipy.interpolate`)**：`PchipInterpolator`、`CubicSpline`、`griddata`、`RBFInterpolator`。

<!-- 后续可补充典型数据（如龙格函数对比、试验曲线补点）的 MATLAB / Python 代码与对比图 -->

## Reference

- MathWorks Documentation: [interp1](https://www.mathworks.com/help/matlab/ref/interp1.html)
- SciPy Documentation: [Interpolation (`scipy.interpolate`)](https://docs.scipy.org/doc/scipy/reference/interpolate.html)
- 相关笔记：[[matlab-linux|Arch Linux 下安装 MATLAB 与中文输入修复]]、[[reflections-on-the-ai-era|AI 时代的思考]]
