---
title: MiniMax Code
description: 在 Paseo 中通过你已安装的 mcode CLI 运行 MiniMax Code。
nav: MiniMax Code
---

# MiniMax Code {#minimax-code}

Paseo 通过你已安装的 `mcode` CLI 提供的 Agent Client Protocol（`mcode acp`）运行 MiniMax Code。它使用你现有的 MiniMax Code 登录状态和配置。

## 开始使用 {#getting-started}

MiniMax Code 已内置在 Paseo 中，并默认启用。

1. 在 daemon 主机上安装 CLI：`npm install -g @minimax-ai/code`。
2. 运行 `mcode login` 登录，或用 `mcode provider set-minimax-key` 保存 MiniMax API Key。
3. 在 Paseo 中启动 Agent 时选择 **MiniMax Code**。

如果 `mcode` 不在 daemon 的 PATH 中，请使用[命令覆盖](/docs/custom-providers#custom-binary)，并在参数中保留 `acp`。

## 模型和权限 {#models-and-permissions}

模型列表来自 MiniMax Code 中配置的模型提供方。Paseo 显示 CLI 提供的 **Default** 和 **Plan** 模式，MiniMax Code 发起的工具审批会显示在 Paseo 中。

如果你之前从 ACP 目录添加过 MiniMax Code，那个条目仍会运行固定版本的 `npx` 包。在 **设置 → 主机 → Providers** 中移除它，即可改用你已安装的 CLI。
