---
sidebar_position: 2
title: Installation
description: How to install Tekzee — run without installing via npx, or install globally with npm.
---

# ⚡ Installation

## Run without installing (recommended)

The fastest way to use Tekzee is via `npx` — no global install required:

```bash
npx tekzee
```

`npx` will always pull the latest version from npm.

## Global install

If you run Tekzee frequently, install it globally:

```bash
npm install -g tekzee
```

Then run it anywhere:

```bash
tekzee
```

## Requirements

| Requirement | Version |
|---|---|
| Node.js | **18 or higher** |
| npm | 8+ (ships with Node 18) |
| Package manager | npm (yarn / pnpm supported for your generated projects) |

:::tip Using nvm?
If you manage multiple Node versions, switch to Node 18+ before running:
```bash
nvm use 18
npx tekzee
```
:::

## inquirer version note

Tekzee uses `inquirer@8` internally (CommonJS compatible).

:::warning TypeError: inquirer.prompt is not a function
If you see this error, it means a conflicting version of inquirer was resolved in your project. Fix it with:

```bash
npm install inquirer@8
```

`inquirer` v9+ switched to ES Modules and is not compatible with CommonJS projects. v8 works out of the box.
:::

## Verify the install

```bash
tekzee --help
```

You should see the list of available generators.
