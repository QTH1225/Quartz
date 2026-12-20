---
title: 开源项目|WordTeX
draft: false
author: Qin Tianhao
authorLink: https://github.com/QTH1225
description: 在 Microsoft Word 和 WPS 文字中按 \ 即可极速输入 LaTeX，并写入绑定 OpenType 数学字体的原生 OMML 公式。
published: 2026-12-19
tags:
  - 开源项目
  - LaTeX
  - Word
  - WPS
---

[GitHub 仓库](https://github.com/QTH1225/WordTeX) · [Releases 下载](https://github.com/QTH1225/WordTeX/releases) · [原始 README](https://github.com/QTH1225/WordTeX/blob/main/README.md)

[![Stars](https://img.shields.io/github/stars/QTH1225/WordTeX?style=flat-square&color=f59e0b)](https://github.com/QTH1225/WordTeX) [![Downloads](https://img.shields.io/github/downloads/QTH1225/WordTeX/total?style=flat-square&color=2ea44f)](https://github.com/QTH1225/WordTeX/releases)

在桌面版 Microsoft Word 或 WPS 文字正文中直接按 `\`，即可在光标旁唤出极简公式框，通过 560+ 命令补全、`Tab` 空位跳格与实时预览编写 LaTeX，回车直接写入绑定 OpenType 数学字体的原生公式（OMML）；无 Microsoft Office 环境时自动启用内置纯 Python MathML → OMML 引擎。

- **原生 TeX 出版级排版**：行内（`Enter`）默认采用紧凑 `\textstyle`，行间/编号公式（`Ctrl + Enter` / `Ctrl + Shift + Enter`）采用展式 `\displaystyle`；内置开源 `Latin Modern Math` 字体，可切换 `STIX Two Math` 等。
- **高效键盘流与学科语法糖**：竖向输入法式光标跟随、自动切换输入法英文模式；内置 104 个分类速写宏（支持无前缀冲突宏**即打即展开**、矩阵内免 `Tab` 展开与实时符号预览）、`\bmat34` / `\iden3` 动态矩阵、`\SI` 单位与 `\ce` 化学式。
- **编号引用与无损双向流转**：自适应单双栏与表格列宽的右编号（`(1)` / `(1-1)` 等）、`\ref` 原生 `REF` 引用域、二次编辑保编号书签；支持选区 `$...$` / `$$...$$` 批量转原生公式，也可一键反向复制为标准 LaTeX。
- **极简轻量与实时设置**：零 `matplotlib` / `numpy` / `Pillow` 依赖，空闲常驻约 **15–25 MB**；8 套公式框经典皮肤，设置中心明暗双色且修改实时生效，支持软件内检查并一键原地升级。

> [!NOTE]
> 插入的公式均为标准 `.docx` 原生 `OMath` 对象，未安装 WordTeX 的协作者、导师与审稿人可直接打开和双击编辑。

## 实机演示

![WordTeX v0.3.0 实机功能演示](https://cdn.jsdelivr.net/gh/QTH1225/WordTeX@main/docs/assets/wordtex-demo.gif)

也可前往 GitHub 观看[高清 MP4 演示视频](https://github.com/QTH1225/WordTeX/blob/main/docs/assets/wordtex-demo.mp4)。

## 与常见公式编辑器对比

| 维度 | **WordTeX** | Word 原生 (`Alt + =`) | MathType | AxMath |
| --- | --- | --- | --- | --- |
| **唤起与输入流** | **正文按 `\` 光标旁直输**，自动切英文模式 | `Alt + =` 行内框，无候选补全 | 独立弹窗，写完关闭写回 | 独立窗口/面板，需进出编辑器 |
| **补全与速写** | **560+ 模糊补全 + `Tab` 跳格 + 分类速写宏** | 无补全与占位符跳格 | 鼠标点选面板为主 | 部分 LaTeX 语法，无动态矩阵速写 |
| **底层格式与协作** | **100% 原生 OMML**，免插件跨机双击可编辑 | 100% 原生 OMML | OLE 对象，无插件常为只读图 | 专属对象/图片，跨机依赖插件 |
| **字体与排版** | **内置开源 `Latin Modern Math`**，行内 `\textstyle` / 行间 `\displaystyle` | 默认 `Cambria Math` | 需授权与字体包匹配 | 仿 TeX 字体仅限自有对象 |
| **编号与引用** | **自适应单双栏右编号 + `\ref` 原生域**，重编保书签 | 需手工无框表排版 | 成熟（依赖专属插件域） | 成熟（依赖自有插件管理） |
| **学科语法糖 & 互转** | `\SI` / `\ce` 直出；**Word ⇄ LaTeX 双向流转** | 需手工排版 | 需手工切换样式 | 支持单条互转与部分模板 |
| **开销与授权** | **开源免费（GPL-3.0）**，空闲 ~18 MB | 随 Office 内置 | 商业按年订阅 | 商业付费授权 |

> MathType 与 AxMath 在可视化鼠标点选符号面板与传统期刊模板上各有积累；WordTeX 聚焦于**键盘流 LaTeX 写作、原生 OMML 跨机协作与正统 TeX 字体美学**。

## 界面展示

<table width="100%">
  <tr>
    <td width="19%" align="left" valign="middle">
      <strong>实时预览与补全</strong><br>
      一体式极简框，原生 OpenType 数学预览与 <code>Tab</code> 跳格。
    </td>
    <td width="31%" align="center" valign="middle">
      <a href="https://github.com/QTH1225/WordTeX/blob/main/docs/assets/popup-preview.png"><img src="https://cdn.jsdelivr.net/gh/QTH1225/WordTeX@main/docs/assets/popup-preview.png" alt="WordTeX 实时预览与补全" width="100%"></a>
    </td>
    <td width="19%" align="left" valign="middle">
      <strong>交叉引用</strong><br>
      输入 <code>\ref</code> 列出已编号公式，回车插入 <code>REF</code> 域。
    </td>
    <td width="31%" align="center" valign="middle">
      <a href="https://github.com/QTH1225/WordTeX/blob/main/docs/assets/popup-xref.png"><img src="https://cdn.jsdelivr.net/gh/QTH1225/WordTeX@main/docs/assets/popup-xref.png" alt="WordTeX 交叉引用" width="100%"></a>
    </td>
  </tr>
  <tr>
    <td width="19%" align="left" valign="middle">
      <strong>常规与皮肤</strong><br>
      8 套公式框皮肤、宏展开时机、明暗外观与自启。
    </td>
    <td width="31%" align="center" valign="middle">
      <a href="https://github.com/QTH1225/WordTeX/blob/main/docs/assets/settings-general.png"><img src="https://cdn.jsdelivr.net/gh/QTH1225/WordTeX@main/docs/assets/settings-general.png" alt="WordTeX 常规与皮肤设置" width="100%"></a>
    </td>
    <td width="19%" align="left" valign="middle">
      <strong>字体与排版</strong><br>
      字形对比预览、一键装字体与 <code>$...$</code> 批量转换。
    </td>
    <td width="31%" align="center" valign="middle">
      <a href="https://github.com/QTH1225/WordTeX/blob/main/docs/assets/settings-typography.png"><img src="https://cdn.jsdelivr.net/gh/QTH1225/WordTeX@main/docs/assets/settings-typography.png" alt="WordTeX 字体与排版设置" width="100%"></a>
    </td>
  </tr>
  <tr>
    <td width="19%" align="left" valign="middle">
      <strong>自定义宏</strong><br>
      8 大类筛选、实时数学符号预览列与 JSON 导入导出。
    </td>
    <td width="31%" align="center" valign="middle">
      <a href="https://github.com/QTH1225/WordTeX/blob/main/docs/assets/settings-macros.png"><img src="https://cdn.jsdelivr.net/gh/QTH1225/WordTeX@main/docs/assets/settings-macros.png" alt="WordTeX 自定义宏管理" width="100%"></a>
    </td>
    <td width="19%" align="left" valign="middle">
      <strong>诊断与迁移</strong><br>
      快捷键速查、UIPI 权限自检与配置目录迁移。
    </td>
    <td width="31%" align="center" valign="middle">
      <a href="https://github.com/QTH1225/WordTeX/blob/main/docs/assets/settings-shortcuts.png"><img src="https://cdn.jsdelivr.net/gh/QTH1225/WordTeX@main/docs/assets/settings-shortcuts.png" alt="WordTeX 快捷键与诊断" width="100%"></a>
    </td>
  </tr>
  <tr>
    <td width="19%" align="left" valign="middle">
      <strong>关于与在线升级</strong><br>
      GitHub Releases 检查、SHA-256 校验与原地升级。
    </td>
    <td width="31%" align="center" valign="middle">
      <a href="https://github.com/QTH1225/WordTeX/blob/main/docs/assets/settings-about.png"><img src="https://cdn.jsdelivr.net/gh/QTH1225/WordTeX@main/docs/assets/settings-about.png" alt="WordTeX 关于与在线升级" width="100%"></a>
    </td>
    <td colspan="2" align="left" valign="middle">
      <strong>统一极简外观</strong><br>
      以上均为明色模式实拍；设置中心另支持沉浸暗色，升级完整保留个人配置与自定义宏。
    </td>
  </tr>
</table>

## 安装、卸载与独立字体包

从 [GitHub Releases](https://github.com/QTH1225/WordTeX/releases) 获取对应资源：

| 资源 | 说明 | 使用方式 |
| --- | --- | --- |
| **`WordTeX-0.3.0-Setup.exe`** | Windows 图形安装向导（推荐） | 双击运行，支持自选安装路径、迁移旧配置并自动部署数学字体 |
| **`WordTeX-0.3.0-windows.zip`** | 便携压缩包 | 解压后运行 `WordTeX.Setup.exe` 或 `Install.cmd` |
| **`WordTeX-Fonts-LatinModernMath.zip`** | **独立数学字体包**（约 `476 KB`，免装主程序） | 解压后双击 **`Install-Font.cmd`** 即可免管理员一键安装（供协作者或仅需字体的电脑使用）；也可直接下载单个字体文件 [`latinmodern-math.otf`](https://github.com/QTH1225/WordTeX/blob/main/wordtex/assets/fonts/latinmodern-math.otf) 右键安装（[GFL 许可](https://github.com/QTH1225/WordTeX/blob/main/wordtex/assets/fonts/FONT-LICENSE.txt)） |

- **环境要求**：Windows 10 / 11 x64（仅写 `HKCU` 用户目录，免管理员） · 桌面版 Microsoft Word 2016–365 或 WPS 文字（无 Office 时自动切换内置纯 Python MathML → OMML 引擎） · Python 3.10+（仅需 `PyQt5`、`pywin32`、`lxml`、`latex2mathml` 四个轻量包；亦可打包内置运行时的离线独立版）。
- **配置与迁移**：配置默认存放在 `<安装路径>\config\`；可在安装向导换路径时自动迁移，也可在 **设置中心 → 快捷键与诊断** 一键迁至 OneDrive 等目录或随时迁回。
- **停用与卸载**：右键托盘 `∑` 图标可随时**暂停监听**；通过 **Windows 设置 → 应用** 或运行 `<安装路径>\Uninstall.exe` 卸载，支持卸载前备份配置或彻底清除 `config` 目录。

## 快捷键与功能速查

| 场景 | 按键 | 功能 |
| --- | --- | --- |
| Word 正文 | `\` | 在光标旁唤出公式框并自动切为英文输入模式（可在设置改为 `$` 或仅快捷键） |
| 空框状态 | `\` | 关闭公式框并在 Word 原样输出 `\` 或中文顿号 `、` |
| Word 正文 | `Ctrl + \` | 光标在公式处无损还原 LaTeX 二次编辑，否则新建公式 |
| 候选列表 / 公式框 | `Tab` / `Shift + Tab` | 接受补全项，或在 `{}` 占位符与矩阵 `&` 单元格之间前后跳转 |
| 公式框选区 | `/`、`{`、`(`、`[` | 包裹为 `\frac{选中}{}` 或成对括号 |
| 公式框粘贴 | `Ctrl + V` | Excel / MATLAB 二维表格粘贴自动转为 `bmatrix` |
| 动态速写 & 宏 | `\bmat34`、`\iden3`、`\aa`、`\sr` | 生成任意维矩阵 / 单位阵 / 分段函数；速写宏输入分隔符自动展开为标准 LaTeX |
| 学科语法糖 | `\SI{9.8}{m/s^2}`、`\ce{H2O}` | 直立排版国际单位制与化学方程式 |
| 收藏 / 草稿 / 历史 | `Ctrl + D` / `\fav`、`Ctrl + Z`、`Alt + ↑/↓` | 收藏常用公式、误关恢复上次草稿、翻阅最近 30 条历史 |
| 复制 / 取消 | `Ctrl + Shift + C` / `Esc` | 复制为标准 `$...$` / `$$...$$` LaTeX / 关闭浮窗交还焦点 |
| **上屏插入** | **`Enter`** / **`Ctrl + Enter`** / **`Ctrl + Shift + Enter`** | 分别插入 **行内公式**（`\textstyle`）、**居中行间**（`\displaystyle`）、**论文右编号**（如 `(1)`、`(1-1)`） |

托盘 `∑` 菜单另提供：**打开设置中心**、**转换选中文本公式**（`$...$` → 原生公式）、**复制选区为 LaTeX**、**统一文档公式字体**与**暂停 / 恢复监听**。

## 常见问题

| 情况 | 处理 |
| --- | --- |
| 按 `\` 未弹出输入框 | 检查托盘是否处于“暂停监听”；仅在文档正文画布（`_WwG`）响应；若 Word 以管理员运行，WordTeX 也需同等权限。 |
| 中文需要输入顿号 `、` | 空框再按一次 `\`（即连按 `\\`）即可原样输出顿号；也可改为 `$` 或仅快捷键唤起。 |
| 公式仍显示 Cambria Math | 安装包已内置 `Latin Modern Math`：在 **字体与排版** 点 **一键免权限安装**，或使用上方的 **独立数学字体包** 部署后重启 Word。 |
| 行内分式偏小 / 编号未更新 | 行内默认遵循 `\textstyle` 规范，局部放大请用 `\dfrac` 或 `\displaystyle`（或改用 `Ctrl + Enter`）；增删编号公式后在 Word 按 `Ctrl + A` + **`F9`** 刷新全部编号与引用域。 |

## 配置与开发

```powershell
pip install -r requirements.txt                                            # 安装 4 个轻量依赖
python WordTeX.pyw                                                         # 从源码启动托盘
pytest tests -v                                                            # 运行全套单测与隔离 Word COM 测试
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\package.ps1  # 构建 Setup.exe 与便携 ZIP（加 -Standalone 可打包离线运行时）
```

<details>
<summary>查看项目目录结构</summary>

```text
WordTeX/
├─ wordtex/
│  ├─ assets/fonts/         内置 Latin Modern Math 字体与 GFL 许可
│  ├─ config.py             便携配置读写、目录迁移、104 个分类速写宏与词频历史
│  ├─ keyboard_hook.py      64 位 Win32 低级键盘钩子（限定 _WwG 画布）
│  ├─ latex_catalog.py      560+ LaTeX 补全库、动态矩阵速写与词频排序
│  ├─ mml2omml_fallback.py  零依赖纯 Python MathML → OMML 转换引擎（WPS / 无 Office 通用）
│  ├─ omml_engine.py        LaTeX -> MathML -> Word OMML 编译器与字体注入
│  ├─ preview_renderer.py   纯原生 QPainter OpenType 数学盒模型预览引擎
│  ├─ updater.py            GitHub Releases 检查、SHA-256 校验与原地升级
│  ├─ word_bridge.py        Word COM 光标定位、双栏右编号、\ref 域与双向转换
│  └─ ui/                   光标跟随公式框、补全弹窗、托盘菜单与五页设置中心
├─ installer/               .NET 4.8 原生安装向导 Setup.cs 与无黑框启动器 Launcher.cs
├─ scripts/                 install.ps1、package.ps1 与图标截图生成脚本
├─ docs/assets/             图标、统一明色界面截图、演示视频与封面素材
├─ tests/                   补全/UI/OMML 与隔离 Word COM 端到端测试
└─ WordTeX.pyw、README.md、LICENSE
```

</details>

## 许可证

Copyright (C) 2026 QTH1225 · 采用 **[GPL-3.0-or-later](https://github.com/QTH1225/WordTeX/blob/main/LICENSE)** 开源协议。依据 GPL-3.0 第 2 条，您使用 WordTeX 创作的 `.docx` 文档与公式不受传染限制，版权完全归作者所有。

| 组件 | 协议 | 用途 |
| --- | --- | --- |
| `PyQt5` | GPL-3.0 | 托盘、浮窗、设置中心与原生矢量渲染 |
| `pywin32` | PSF | Word COM 自动化与 Win32 交互 |
| `lxml` | BSD-3-Clause | MathML / OpenXML 树解析 |
| `latex2mathml` | MIT | LaTeX 至 MathML 转换 |
| `latinmodern-math.otf` | [GUST Font License (GFL)](https://github.com/QTH1225/WordTeX/blob/main/wordtex/assets/fonts/FONT-LICENSE.txt) | 内置及独立分发的开源数学字体 |

## 相关内容

- [[github-wordgit|开源项目｜WordGit]]
- [[github-latex-in-icm-mcm|开源项目｜美赛 LaTeX 模板]]
- [[latex-snippets|LaTeX 中的 Snippets 设置]]
- [[Projects|参与项目]]

## Star History

如果 WordTeX 对你有帮助，欢迎点个 Star。

<a href="https://www.star-history.com/#QTH1225/WordTeX&amp;Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=QTH1225/WordTeX&amp;type=Date&amp;theme=dark">
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=QTH1225/WordTeX&amp;type=Date">
    <img src="https://api.star-history.com/chart?repos=QTH1225/WordTeX&amp;type=Date" alt="WordTeX 在 GitHub 上的 Star 增长曲线">
  </picture>
</a>
