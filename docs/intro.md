---
sidebar_position: 1
title: Introduction
description: What is Tekzee? A Node.js CLI that scaffolds Express/MongoDB backend boilerplate in seconds.
---

# ⚡ What is Tekzee?

**Tekzee** is an interactive command-line tool for Node.js/Express/MongoDB backends.

Instead of copy-pasting boilerplate from old projects, you run one command and the CLI writes clean, consistent, production-aware files directly into your project — configs, controllers, routes, services, middleware, and `.env` snippets all at once.

```bash
npx tekzee
```

## How it works

Every generator follows the same pattern:

1. **Select** providers / features via checkbox prompts.
2. **Choose** which files to generate.
3. **Pick** an output directory.
4. **Confirm** — files are written instantly.

## Quick Start

```bash
# Run without installing (recommended)
npx tekzee

# Or install globally and run
npm install -g tekzee
tekzee
```

:::info Node.js version
Tekzee requires **Node.js 18+**. It uses `inquirer@8` (CommonJS compatible).
:::

## The 8 generators

| Generator | What it builds |
|---|---|
| 🚀 [Startup](./generators/startup) | Express + MongoDB server scaffolding |
| 🔐 [Auth](./generators/auth) | JWT auth, bcrypt, role-based access |
| ⚙️ [CRUD](./generators/crud) | Full REST API with interactive schema builder |
| 📧 [Email](./generators/email) | Email service (Nodemailer / Resend / SendGrid) |
| 📁 [File Upload](./generators/file-upload) | Multer uploads (Local / Cloudinary / S3) |
| 🤖 [AI](./generators/ai) | AI chat (OpenAI / Claude / Gemini / Groq) |
| 🔌 [Socket](./generators/socket) | Real-time (Socket.io / native ws) |
| 💳 [Payment](./generators/payment) | Payments (Stripe / Razorpay / PayPal) |

## Core design principles

- **No lock-in** — choose only the providers you want; unused code is never written.
- **Safe `.env` appending** — running multiple generators never overwrites existing keys.
- **Consistent conventions** — all generated files follow the same patterns so they work together without manual glue.
- **Production-aware** — generated code calls `next(error)`, uses environment variables, and documents what to swap for production (Redis, DB-backed history, etc.).
