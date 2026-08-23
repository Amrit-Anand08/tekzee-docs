---
sidebar_position: 6
title: 🤖 AI
description: AI chat integration with conversation history and streaming for OpenAI, Claude, Gemini, and Groq.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 🤖 AI Generator

## What it does

The AI generator creates an **AI chat integration** with in-memory conversation history, optional streaming, and a shared error middleware. Pick one or more providers and get a fully functional chat API in seconds.

```bash
tekzee ai
# or: tekzee add ai
```

## Supported providers

| Provider | Models available |
|---|---|
| **OpenAI** | gpt-4o, gpt-4o-mini, gpt-4-turbo, gpt-3.5-turbo |
| **Anthropic (Claude)** | claude-opus-4-5, claude-sonnet-4-5, claude-haiku-4-5 |
| **Google Gemini** | gemini-2.0-flash, gemini-1.5-pro, gemini-1.5-flash |
| **Groq** | llama-3.3-70b-versatile, llama-3.1-8b-instant, mixtral-8x7b-32768, gemma2-9b-it |

## Files generated

| File | Purpose |
|---|---|
| `src/config/{provider}.js` | Provider client initialisation |
| `src/controllers/{provider}.controller.js` | `normalChat`, `streamChat` (optional), `clearHistory`, `getHistory` |
| `src/routes/{provider}.routes.js` | Protected chat routes |
| `src/middleware/aiError.middleware.js` | Handles 401/429/404/503 AI errors cleanly |

## API routes generated

```
POST   /api/ai/chat      → chat with history (body: { message })
POST   /api/ai/stream    → streaming chat    (body: { message }) [if streaming enabled]
GET    /api/ai/history   → view chat history
DELETE /api/ai/history   → clear chat history
```

## Wire up in `app.js`

```js
const openaiRouter = require('./src/routes/openai.routes');
app.use('/api/ai', openaiRouter);

// Mount the AI error handler AFTER all other routes:
const { aiErrorHandler } = require('./src/middleware/aiError.middleware');
app.use(aiErrorHandler);
```

## Provider setup

<Tabs>
  <TabItem value="openai" label="OpenAI" default>

### OpenAI

**Install dependency:**
```bash
npm install openai
```

**Environment variables:**
```env
OPENAI_API_KEY=sk-...
```

**Available models:**
- `gpt-4o` — Most capable, best for complex reasoning
- `gpt-4o-mini` — Fast and cost-effective
- `gpt-4-turbo` — Extended context window
- `gpt-3.5-turbo` — Fastest, most economical

**Example chat request:**
```bash
curl -X POST http://localhost:3000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{ "message": "Explain async/await in JavaScript" }'
```

  </TabItem>
  <TabItem value="claude" label="Claude (Anthropic)">

### Anthropic Claude

**Install dependency:**
```bash
npm install @anthropic-ai/sdk
```

**Environment variables:**
```env
ANTHROPIC_API_KEY=sk-ant-...
```

**Available models:**
- `claude-opus-4-5` — Most capable, best for complex tasks
- `claude-sonnet-4-5` — Balanced speed and capability
- `claude-haiku-4-5` — Fastest and most compact

**Example chat request:**
```bash
curl -X POST http://localhost:3000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{ "message": "Write a regex to validate email addresses" }'
```

  </TabItem>
  <TabItem value="gemini" label="Gemini (Google)">

### Google Gemini

**Install dependency:**
```bash
npm install @google/generative-ai
```

**Environment variables:**
```env
GEMINI_API_KEY=...
```

**Available models:**
- `gemini-2.0-flash` — Fastest, great for real-time applications
- `gemini-1.5-pro` — Best multi-modal reasoning
- `gemini-1.5-flash` — Fast with a large context window

**Example chat request:**
```bash
curl -X POST http://localhost:3000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{ "message": "What is the difference between REST and GraphQL?" }'
```

  </TabItem>
  <TabItem value="groq" label="Groq">

### Groq

Groq offers ultra-fast inference on open-source models.

**Install dependency:**
```bash
npm install groq-sdk
```

**Environment variables:**
```env
GROQ_API_KEY=gsk_...
```

**Available models:**
- `llama-3.3-70b-versatile` — Llama 3.3, versatile and powerful
- `llama-3.1-8b-instant` — Fastest Llama model
- `mixtral-8x7b-32768` — Mixture of Experts architecture
- `gemma2-9b-it` — Google Gemma 2, instruction-tuned

**Example chat request:**
```bash
curl -X POST http://localhost:3000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{ "message": "How does Groq LPU hardware work?" }'
```

  </TabItem>
</Tabs>

## Conversation history

Chat history is stored **in-memory** per user, keyed by `req.user._id`:

```js
// Inside the generated controller:
const histories = new Map(); // Map<userId, messages[]>
```

:::info Production: swap for Redis
The in-memory Map resets on every server restart. For production, replace it with Redis:

```js
const Redis = require('ioredis');
const client = new Redis(process.env.REDIS_URL);

const getHistory = async (userId) => {
  const data = await client.get(`chat:${userId}`);
  return data ? JSON.parse(data) : [];
};
const saveHistory = async (userId, history) => {
  await client.setex(`chat:${userId}`, 3600, JSON.stringify(history)); // 1-hour TTL
};
```
:::

## AI error middleware

The generated `aiError.middleware.js` catches common AI provider errors and returns clean JSON responses:

| HTTP Status | Cause | Response message |
|---|---|---|
| 401 | Invalid API key | "Invalid API key. Check your .env file." |
| 429 | Rate limit exceeded | "Rate limit exceeded. Try again shortly." |
| 404 | Model not found | "Model not found. Check the model name." |
| 503 | Provider service down | "AI service temporarily unavailable." |
