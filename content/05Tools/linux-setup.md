---
title: 初识Linux
draft: true
author: Qin Tianhao
authorLink: https://github.com/QTH1225
description: Linux安装及基本配置
published: 2025-01-01
tags:
  - Linux
  - 系统配置
---

## Linux的双系统安装
### 引导模式查看
在安装时，Ubuntu 必须使用与 Windows 相同的引导模式：右键开始菜单 → 运行，输入 `msinfo32`，查看其中的“BIOS 模式”是否为 `UEFI`。

### 磁盘分区格式查看
右键开始菜单 → 磁盘管理，找到 Windows 所在的磁盘（一般是 C 盘所在的磁盘，对应左侧的磁盘 0 或磁盘 1），右键选择“属性 → 卷”，查看磁盘分区形式是否为 `GPT`。如果为 `MBR`，建议先备份数据后再转换为 `GPT`。

采用 `UEFI + GPT` 的分区格式可以让多个系统共享 EFI 引导分区，重装其中一个系统时也不容易破坏另一个系统的引导。

### 下载 Ubuntu 光盘映像文件
可以使用国内镜像源下载自己需要的版本（注意区分桌面版与无图形界面的 `Server` 版），下载的是 `.iso` 光盘映像文件而不是 `.zip` 压缩包。

### 制作 Ubuntu 安装盘
制作安装盘需要一个容量足够的 U 盘，且制作过程会格式化整个 U 盘，务必先备份 U 盘中的所有文件。

这里推荐使用 [Ventoy](https://www.ventoy.net/)：下载解压后插入 U 盘，运行 `Ventoy2Disk.exe`，选中目标 U 盘；在“配置选项 → 分区类型”中切换为与 Windows 一致的 `GPT` 格式，确认设备无误后点击安装。等待完成后，U 盘卷标会变为 `Ventoy`，直接把下载好的 `.iso` 文件复制进去即可。

### 关闭 BitLocker
右键开始菜单 → 磁盘管理，如果分区信息中显示“BitLocker 已加密”，安装双系统前应先关闭加密（如需 48 位恢复密钥可在微软账户的 Recovery Keys 中查看）。在 Windows 设置中搜索“设备加密设置”并关闭设备加密，等待解密完成后再到磁盘管理确认加密字样消失。

### 关闭独显直连
部分游戏本（尤其是 NVIDIA 独显机型）在 BIOS 或品牌控制软件（如联想拯救者电脑管家）中默认开启“独显直连”时，Ubuntu Live 环境可能会因为缺少闭源显卡驱动而出现黑屏或花屏。建议在安装前先切换为**混合输出**（Hybrid / MSHybrid）模式，待系统安装完成并装好专有驱动后再按需切回。

### 压缩 Windows 分区
右键开始菜单 → 磁盘管理，挑选一块剩余空间较大的分区，右键选择“压缩卷”并输入要划给 Ubuntu 的空间大小。如果“可用压缩空间”明显小于实际剩余空间，通常是不可移动文件或碎片导致的，可先清理休眠/分页文件或使用 DiskGenius 调整分区。压缩完成后会出现一段“未分配”空间。

### BIOS 设置
重启计算机进入 BIOS（例如屏幕提示 `To interrupt normal startup, press Enter` 时按 `Enter`，不同品牌快捷键不同，可按机型查询）：
1. 关闭 `Secure Boot`（以联想为例，在 `Security` 菜单下关闭）；
2. 若硬盘控制器开启了 `Intel RST / VMD`，部分机型需将 SATA 模式切换为 `AHCI`（修改前建议先确认 Windows 已配置安全模式引导，避免切回 Windows 蓝屏）；
3. 在 `Startup / Boot` 菜单中将 Ventoy U 盘拖至第一启动项（若未识别可更换 USB 接口或 U 盘重试），最后选择 `Save and Exit` 保存退出。

### U 盘启动
重启后会进入 Ventoy 菜单并列出 U 盘里的 `.iso` 镜像（可以同时放多个 Windows 或 Linux 镜像）。选中 Ubuntu 镜像按 `Enter`，依次选择 `Boot in normal mode` 与 `Try or Install Ubuntu` 进入安装界面。如果直接跳回了 Windows，需回 BIOS 检查启动顺序，或改用 Rufus 重新制作启动盘。

### 安装 Ubuntu
1. 将语言选择为简体中文，键盘布局保持默认；
2. 安装选项中可按需取消“安装 Ubuntu 时下载更新”以加快进度，并勾选“为图形或无线硬件以及其它媒体格式安装第三方软件”；
3. 安装类型选择“其他选项（手动分区）”，跳过 Ventoy U 盘设备，找到前面腾出的空闲分区，点击 `+` 创建根挂载点 `/`（如需独立家目录可再分 `/home`）；
4. 将“安装启动引导器的设备”指向 Windows 原有的 EFI 分区（通常标注为 `Windows Boot Manager` 所在分区），最后点击“现在安装”，完成时区、用户名与密码设置即可。

## Linux的软件配置

### MATLAB（Arch Linux / Niri）

在 Arch Linux 的 Niri/Wayland 桌面上使用 MPM 安装 MATLAB R2026b，以及下载中断、启动崩溃和中文输入无法切换的完整排查，单独记录在 [[matlab-linux|Arch Linux 下安装 MATLAB 与中文输入修复]]。最终通过在线授权模式启动，并使用 `QT_IM_MODULE=ibus`、`QT_IM_MODULES=ibus`、`QT_QPA_PLATFORM=xcb` 和 `IBUS_USE_PORTAL=1` 接通 Fcitx5 的 IBus 兼容接口。

### 系统备份（Backup / Timeshift）
可以直接使用 Ubuntu 自带的备份工具，或安装 Timeshift 定期制作系统快照。配置备份时需注意区分“仅备份系统文件”与“是否包含个人家目录文件”。

### Rime 输入法
由于 Ubuntu 24.04 默认使用 IBus 框架，安装 `ibus-rime` 后可在用户配置目录 `~/.config/ibus/rime/` 下看到类似以下文件结构（方案选择与双拼配置另见 [[rime-input|小狼毫输入法配置]]）：
```text
rime/
├── build/
├── luna_pinyin.userdb/
├── user.yaml
└── installation.yaml
```
常见的商业输入法候选框默认是横向排布，而 Rime 刚配置好时可能是纵向排布。可以在 `~/.config/ibus/rime/ibus_rime.custom.yaml`（或在构建配置 `ibus_rime.yaml` 中）配置为横向显示后重新部署：
```yaml
style:
  cursor_type: insert
  horizontal: true
  inline_preedit: true
  preedit_style: composition
```

### Flameshot 截图修复
在 Ubuntu 22.04 / 24.04 等默认使用 Wayland 显示服务器的环境下，安装 Flameshot 后直接截图可能会报错 `Unable to capture screen`（旧版系统默认使用 Xorg / X11）。可以先通过以下命令查看当前会话使用的显示服务器：
```bash
echo $XDG_SESSION_TYPE
```
此时可以切回 Xorg（X11），但博主这里采用的是保留 Wayland、直接配置自定义快捷键的方式：打开 `Settings -> Keyboard -> Custom Shortcuts -> +`，添加以下快捷方式即可正常调用截图：
```text
Name: Flameshot
Command: sh -c "QT_QPA_PLATFORM=wayland flameshot gui"
Shortcut: Ctrl + 1（自定义快捷键）
```

### 音乐播放器安装
博主先尝试安装了 Listen1，但在下载 AppImage 格式文件后单击打开没有反应，于是从终端运行 `./listen1_2.33.0_linux_x86_64.AppImage` 查看是否缺失依赖，出现了如下提示：
```bash
dlopen(): error loading libfuse.so.2

AppImages require FUSE to run.
You might still be able to extract the contents of this AppImage
if you run it with the --appimage-extract option.
```
在 **Ubuntu 24.04 及以上** 可以使用如下命令安装缺失的 FUSE 依赖：
```bash
sudo add-apt-repository universe
sudo apt install libfuse2t64
```
安装完成后发现还是报沙箱的错误，错误信息如下：
```bash
[33527:1105/213855.071123:FATAL:setuid_sandbox_host.cc(163)] The SUID sandbox helper binary was found, but is not configured correctly. Rather than run without sandboxing I'm aborting now. You need to make sure that /tmp/.mount_listenUrdcN5/chrome-sandbox is owned by root and has mode 4755.
```
查阅后可以通过 `./listen1_2.33.0_linux_x86_64.AppImage --no-sandbox` 解除沙箱限制。但是比较遗憾，上游 issue `#1372` 中提到 `v2.33.0` 目前无法进行网易云登录。随后博主尝试了 YesPlayMusic 项目，但也遇到了 `#2270` 中的问题且存在封号风险；最终换用了 AlgerMusic，可以正常适配网易云登录。

### fzf 安装与终端效率工具

[fzf](https://github.com/junegunn/fzf) 是一个命令行模糊查找工具，非常适合在 Linux 终端里快速检索历史命令和文件路径：

```bash
# Ubuntu / Debian
sudo apt install fzf

# Arch Linux
sudo pacman -S fzf
```

在对应的 Shell 配置文件中启用键位绑定并重新加载终端：

```bash
# Bash（~/.bashrc）：fzf >= 0.48
eval "$(fzf --bash)"
# 若 Ubuntu apt 安装版本较旧（如 0.44），可改为：
# source /usr/share/doc/fzf/examples/key-bindings.bash

# Zsh（~/.zshrc）：fzf >= 0.48
source <(fzf --zsh)
# 旧版可改为：
# source /usr/share/doc/fzf/examples/key-bindings.zsh
```

启用后，常用的三个快捷键即可直接生效：
- `Ctrl + R`：模糊搜索命令历史
- `Ctrl + T`：模糊搜索当前目录下的文件并插入命令行
- `Alt + C`：模糊搜索并快速 `cd` 进入子目录

## 相关笔记

- [[matlab-linux|Arch Linux 下安装 MATLAB 与中文输入修复]]
- [[rime-input|小狼毫输入法配置]]
