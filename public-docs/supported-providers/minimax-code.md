---
title: MiniMax Code
description: Run MiniMax Code in Paseo with your installed mcode CLI.
nav: MiniMax Code
order: 29
category: Providers
---

# MiniMax Code

Paseo runs MiniMax Code through the Agent Client Protocol (`mcode acp`) on your installed `mcode` CLI. It uses your existing MiniMax Code sign-in and configuration.

## Getting started

MiniMax Code is built into Paseo and enabled by default.

1. Install the CLI on your daemon host: `npm install -g @minimax-ai/code`.
2. Sign in with `mcode login`, or save a MiniMax API key with `mcode provider set-minimax-key`.
3. In Paseo, choose **MiniMax Code** when you start an agent.

If `mcode` is outside your daemon PATH, use a [command override](/docs/custom-providers#custom-binary) and keep `acp` in the arguments.

## Models and permissions

The model list comes from the providers configured in MiniMax Code. Paseo shows the **Default** and **Plan** modes from the CLI, and tool approvals that MiniMax Code requests appear in Paseo.

If you added MiniMax Code from the ACP catalog earlier, that entry keeps running the pinned `npx` package. Remove it in **Settings → Host → Providers** to use your installed CLI.
