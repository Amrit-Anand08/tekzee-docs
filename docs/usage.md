---
sidebar_position: 3
title: Usage
description: How to use Tekzee — interactive menu, direct commands, plugin/add mode, and help.
---

# 🖥️ Usage

Tekzee offers three ways to run generators — pick whichever fits your workflow.

## Interactive menu

```bash
tekzee
```

Launches an interactive menu. Use arrow keys to navigate, Enter to select a generator.

## Direct commands

Run a specific generator without the menu:

```bash
tekzee startup    # Express + MongoDB scaffolding
tekzee auth       # JWT authentication
tekzee crud       # CRUD API with schema builder
tekzee email      # Email service
tekzee upload     # File upload
tekzee ai         # AI chat integration
tekzee socket     # WebSocket server
tekzee payment    # Payment integration
```

## Plugin / add mode

Add a feature to an **existing** project using the `add` subcommand:

```bash
tekzee add auth
tekzee add socket
tekzee add payment
tekzee add ai
tekzee add crud
tekzee add email
tekzee add upload
```

:::info add vs direct
`tekzee add <plugin>` and `tekzee <plugin>` run the **same generator**. The `add` syntax is more expressive when you're mid-project and want to make your intent clear.
:::

## Help

```bash
tekzee --help
```

## Recommended workflow

For a new project, run generators in this order:

1. `tekzee startup` — get the Express server running first
2. `tekzee auth` — add authentication
3. `tekzee crud` — add resources one at a time
4. Any combination of `email`, `upload`, `ai`, `socket`, `payment`

:::tip Safe to run multiple times
Each generator appends new `.env` keys without overwriting existing ones. You can run as many generators as you like in the same project.
:::
