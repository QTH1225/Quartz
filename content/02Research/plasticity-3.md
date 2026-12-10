---
title: 弹塑性力学|应力分析
draft: true
author: Qin Tianhao
authorLink: https://github.com/QTH1225
description: 弹塑性力学中的应力分析：外力、应力张量、柯西斜截面公式、静力平衡微分方程、主应力与不变量及应力球偏分解。
published: 2025-11-27
tags:
  - 弹塑性力学
---

> 本篇承接 [[plasticity-1|弹塑性力学｜绪论及基础概念]] 与 [[plasticity-2|弹塑性力学｜张量分析初步]]，讨论固体一点的应力状态与斜截面应力表达。

## 外力

### 体力

体力是指物体单位体积上所受的外力（如重力、惯性力等），其定义及分量表达式如下：

$$
\mathbf{f} = \lim_{\Delta V \to 0} \frac{\Delta \mathbf{F}}{\Delta V} = f_{x}\mathbf{i} + f_{y}\mathbf{j} + f_{z}\mathbf{k}
$$

该定义公式说明以下几个问题：

1. $\mathbf{f}$ 是空间坐标的连续分布函数；
2. $\mathbf{f}$ 的作用分布方式是任意的；
3. $f_{x}, f_{y}, f_{z}$ 的正负号由坐标轴正向确定。

### 面力

面力是指作用于物体表面单位面积上的外力（如接触压力、流体静压等），其定义及分量表达式如下：

$$
\bar{\mathbf{f}} = \lim_{\Delta S \to 0} \frac{\Delta \mathbf{F}}{\Delta S} = \bar{f}_{x}\mathbf{i} + \bar{f}_{y}\mathbf{j} + \bar{f}_{z}\mathbf{k}
$$

同样满足：

1. $\bar{\mathbf{f}}$ 是边界面坐标的分布函数；
2. $\bar{\mathbf{f}}$ 的加载方式是任意的；
3. $\bar{f}_{x}, \bar{f}_{y}, \bar{f}_{z}$ 的正负号由坐标轴正向确定。

## 应力矢量与应力张量

### 应力矢量的定义

应力矢量为由外力引起的在 $P$ 点某一截面上的内力分布集度，其公式为：

$$
\mathbf{p}_{n} = \lim_{\Delta A \to 0} \frac{\Delta \mathbf{F}}{\Delta A}
$$

可以将应力矢量分解为沿截面外法线方向的法向分量 $\sigma_{n}$（正应力）与截面内的切向分量 $\tau_{n}$（切应力）：

$$
\mathbf{p}_{n} = \sigma_{n}\mathbf{n} + \tau_{n}\mathbf{s}
$$

其中 $\mathbf{n}$ 是截面外法线单位矢量，$\mathbf{s}$ 为截面内切应力方向的单位矢量；在直角坐标系中也可以按坐标轴分量写为：

$$
\mathbf{p}_{n} = p_{x}\mathbf{i} + p_{y}\mathbf{j} + p_{z}\mathbf{k}
$$

### 应力张量

为了研究通过一点 $P$ 在不同截面上的应力，我们定义物体在一点的应力状态为通过该点 $P$ 的各个截面上应力状况的集合：

- $x$ 面的应力为 $\sigma_{x}, \tau_{xy}, \tau_{xz}$
- $y$ 面的应力为 $\sigma_{y}, \tau_{yx}, \tau_{yz}$
- $z$ 面的应力为 $\sigma_{z}, \tau_{zx}, \tau_{zy}$

将这 9 个分量排列成矩阵形式，称为应力矩阵：

$$
\begin{pmatrix}
\sigma_{x} & \tau_{xy} & \tau_{xz} \\
\tau_{yx} & \sigma_{y} & \tau_{yz} \\
\tau_{zx} & \tau_{zy} & \sigma_{z}
\end{pmatrix}
=
\begin{pmatrix}
\sigma_{11} & \sigma_{12} & \sigma_{13} \\
\sigma_{21} & \sigma_{22} & \sigma_{23} \\
\sigma_{31} & \sigma_{32} & \sigma_{33}
\end{pmatrix}
$$

下面介绍应力符号的含义。以 $\tau_{xy}$ 为例，第一个下标 $x$ 表示 $\tau$ 所在截面的外法线方向，第二个下标 $y$ 表示 $\tau$ 的作用方向。应力正负号规定如下：

- **正应力**：拉为正，压为负；
- **切应力**：在坐标正面上，与坐标正向一致为正；在坐标负面上，与坐标正向相反时为正。

如果将 $x, y, z$ 用 $1, 2, 3$ 表示，则可以简记为二阶应力张量 $\sigma_{ij}$：

$$
\sigma_{ij} = \begin{pmatrix}
\sigma_{11} & \sigma_{12} & \sigma_{13} \\
\sigma_{21} & \sigma_{22} & \sigma_{23} \\
\sigma_{31} & \sigma_{32} & \sigma_{33}
\end{pmatrix} \quad (i, j = 1, 2, 3)
$$

由于应力张量定义在物体的每个质点上，因此它是位置的函数 $\sigma_{ij}(x, y, z)$，称为物体的应力张量场，简称应力场。根据切应力互等定理有 $\sigma_{ij} = \sigma_{ji}$，也就是说应力张量是对称张量，对应的应力矩阵是对称矩阵，独立分量由 9 个减为 6 个。

## 任意斜截面上的应力

设通过点 $P$ 的任意斜截面外法线单位矢量为 $\mathbf{n} = (n_{1}, n_{2}, n_{3}) = (l, m, n)$，取包含点 $P$ 的微四面体作静力平衡分析，即可得到著名的**柯西应力公式（Cauchy's Stress Formula）**：

$$
p_{i} = \sigma_{ji}n_{j} = \sigma_{ij}n_{j} \quad (i, j = 1, 2, 3)
$$

展开为直角坐标分量形式即：

$$
\begin{cases}
p_{x} = \sigma_{x}l + \tau_{yx}m + \tau_{zx}n \\
p_{y} = \tau_{xy}l + \sigma_{y}m + \tau_{zy}n \\
p_{z} = \tau_{xz}l + \tau_{yz}m + \sigma_{z}n
\end{cases}
$$

由此可进一步求出该斜截面上的正应力 $\sigma_{n}$ 与切应力大小 $\tau_{n}$：

$$
\sigma_{n} = \mathbf{p}_{n} \cdot \mathbf{n} = p_{i}n_{i} = \sigma_{ij}n_{i}n_{j}
$$

$$
\tau_{n} = \sqrt{|\mathbf{p}_{n}|^{2} - \sigma_{n}^{2}} = \sqrt{p_{i}p_{i} - \sigma_{n}^{2}}
$$

## 静力平衡微分方程与应力边界条件

在变形体内部任取一微六面体（边长为 $\mathrm{d}x, \mathrm{d}y, \mathrm{d}z$），考虑三个坐标方向的静力平衡并忽略高阶微量，即可得到直角坐标系下的**静力平衡微分方程**：

$$
\begin{cases}
\dfrac{\partial \sigma_{x}}{\partial x} + \dfrac{\partial \tau_{yx}}{\partial y} + \dfrac{\partial \tau_{zx}}{\partial z} + f_{x} = 0 \\[6pt]
\dfrac{\partial \tau_{xy}}{\partial x} + \dfrac{\partial \sigma_{y}}{\partial y} + \dfrac{\partial \tau_{zy}}{\partial z} + f_{y} = 0 \\[6pt]
\dfrac{\partial \tau_{xz}}{\partial x} + \dfrac{\partial \tau_{yz}}{\partial y} + \dfrac{\partial \sigma_{z}}{\partial z} + f_{z} = 0
\end{cases}
$$

借助 [[plasticity-2|张量下标与求和约定]]，上述三式可紧凑地写为：

$$
\frac{\partial \sigma_{ji}}{\partial x_{j}} + f_{i} = 0 \quad \text{或简记为} \quad \sigma_{ji,j} + f_{i} = 0 \quad (i, j = 1, 2, 3)
$$

其中逗号下标表示对相应坐标求偏导。由力矩平衡可导出切应力互等定理 $\sigma_{ij} = \sigma_{ji}$。

在给定面力 $\bar{\mathbf{f}} = (\bar{f}_{1}, \bar{f}_{2}, \bar{f}_{3})$ 的外边界 $S_{\sigma}$ 上，由柯西应力公式直接得到**应力边界条件**：

$$
\sigma_{ji}n_{j} = \bar{f}_{i} \quad (\text{在 } S_{\sigma} \text{ 上})
$$

## 主应力、主方向与应力张量不变量

如果在通过点 $P$ 的某个截面上切应力为零（即 $\mathbf{p}_{n}$ 沿外法线方向 $\mathbf{n}$），则称该截面为**主平面**，其法线方向 $\mathbf{n}$ 为**主方向**，对应的正应力 $\sigma$ 为**主应力**。此时 $\mathbf{p}_{n} = \sigma \mathbf{n}$，代入柯西应力公式可得齐次线性方程组：

$$
(\sigma_{ij} - \sigma \delta_{ij}) n_{j} = 0
$$

由于单位法矢量满足 $n_{i}n_{i} = 1$（非零解），系数行列式必须为零：

$$
\det(\sigma_{ij} - \sigma \delta_{ij}) = 0
$$

展开后即得关于主应力 $\sigma$ 的特征方程：

$$
\sigma^{3} - I_{1}\sigma^{2} + I_{2}\sigma - I_{3} = 0
$$

式中的三个系数 $I_{1}, I_{2}, I_{3}$ 称为**应力张量的第一、第二、第三不变量**，它们不随直角坐标系的旋转而改变：

$$
\begin{aligned}
I_{1} &= \sigma_{ii} = \sigma_{x} + \sigma_{y} + \sigma_{z} = \sigma_{1} + \sigma_{2} + \sigma_{3} \\
I_{2} &= \frac{1}{2}(\sigma_{ii}\sigma_{jj} - \sigma_{ij}\sigma_{ji}) = \sigma_{x}\sigma_{y} + \sigma_{y}\sigma_{z} + \sigma_{z}\sigma_{x} - \tau_{xy}^{2} - \tau_{yz}^{2} - \tau_{zx}^{2} = \sigma_{1}\sigma_{2} + \sigma_{2}\sigma_{3} + \sigma_{3}\sigma_{1} \\
I_{3} &= \det(\sigma_{ij}) = \sigma_{1}\sigma_{2}\sigma_{3}
\end{aligned}
$$

由于应力张量 $\sigma_{ij}$ 是实对称二阶张量，特征方程必有三个实根（通常按 $\sigma_{1} \ge \sigma_{2} \ge \sigma_{3}$ 排序），且对应三个互相正交的主方向。在主应力坐标系下，一点的最大切应力为：

$$
\tau_{\max} = \frac{\sigma_{1} - \sigma_{3}}{2}
$$

## 应力球张量与应力偏张量

在 [[plasticity-1|绪论的布里奇曼静水压力实验]] 中提到：静水压力主要引起材料的弹性体积变化，对金属等材料的塑性屈服基本无影响；真正决定材料是否进入塑性屈服的是使物体发生形状畸变的剪应力部分。因此，塑性力学中常将应力张量分解为**应力球张量**与**应力偏张量**之和。

定义平均应力（静水应力）为：

$$
\sigma_{m} = \frac{1}{3}\sigma_{kk} = \frac{1}{3}(\sigma_{x} + \sigma_{y} + \sigma_{z}) = \frac{1}{3}I_{1}
$$

则应力张量可唯一分解为：

$$
\sigma_{ij} = \sigma_{m}\delta_{ij} + s_{ij}
$$

其中 $\sigma_{m}\delta_{ij}$ 为**应力球张量**（各方向正应力均等于 $\sigma_{m}$，无切应力，对应体积变化），$s_{ij} = \sigma_{ij} - \sigma_{m}\delta_{ij}$ 为**应力偏张量**（对应形状畸变）。

与应力张量类似，应力偏张量也存在三个不变量 $J_{1}, J_{2}, J_{3}$：

$$
\begin{aligned}
J_{1} &= s_{ii} = s_{1} + s_{2} + s_{3} = 0 \\
J_{2} &= \frac{1}{2}s_{ij}s_{ij} = \frac{1}{6}\left[(\sigma_{x}-\sigma_{y})^{2} + (\sigma_{y}-\sigma_{z})^{2} + (\sigma_{z}-\sigma_{x})^{2} + 6(\tau_{xy}^{2}+\tau_{yz}^{2}+\tau_{zx}^{2})\right] \\
      &= \frac{1}{6}\left[(\sigma_{1}-\sigma_{2})^{2} + (\sigma_{2}-\sigma_{3})^{2} + (\sigma_{3}-\sigma_{1})^{2}\right] \\
J_{3} &= \det(s_{ij}) = \frac{1}{3}s_{ij}s_{jk}s_{ki} = s_{1}s_{2}s_{3}
\end{aligned}
$$

其中，**应力偏张量第二不变量 $J_{2}$** 是塑性力学中最核心的量之一：常用的 **von Mises 屈服准则**直接由 $J_{2} = k^{2}$ 给出，而 **Tresca 屈服准则**则由前述最大切应力 $\tau_{\max} = (\sigma_{1} - \sigma_{3})/2 = k$ 给出，二者共同构成了后续塑性本构理论的起点。

## 相关笔记

- [[plasticity-1|弹塑性力学｜绪论及基础概念]]
- [[plasticity-2|上一篇：弹塑性力学｜张量分析初步]]
