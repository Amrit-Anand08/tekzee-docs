---
sidebar_position: 7
title: FAQ
description: Frequently asked questions about Tekzee — common errors, usage patterns, and production tips.
---

# ❓ Frequently Asked Questions

## TypeError: inquirer.prompt is not a function

:::warning Fix inquirer version
If you see `TypeError: inquirer.prompt is not a function`, a conflicting version of inquirer was resolved:

```bash
npm install inquirer@8
```

Inquirer v9+ switched to ES Modules. v8 is CommonJS-compatible and works out of the box with Tekzee.
:::

---

## Can I run multiple generators into the same project?

**Yes — that's the intended workflow.**

Run Startup first, then Auth, then CRUD for each resource, then any integrations you need. The `.env` append logic means keys are never duplicated or overwritten.

:::tip Recommended order
1. `tekzee startup` — get the Express server running
2. `tekzee auth` — add authentication
3. `tekzee crud` — one run per resource
4. `tekzee email`, `tekzee upload`, `tekzee ai`, `tekzee socket`, `tekzee payment` — as needed
:::

---

## What is the difference between `tekzee crud` and `tekzee add crud`?

They run the **same generator**. The `tekzee add <plugin>` syntax is just a more expressive way to say "I'm adding this to an existing project" — useful when running `tekzee` mid-project feels ambiguous.

---

## Do I need all providers for a generator?

**No.** Every generator lets you deselect providers and features via checkboxes. Unused code is never written.

For example, you can set up Stripe only, without Razorpay or PayPal.

---

## The generated code uses `next(error)` but there's no global error handler — what do I add?

Add this at the bottom of `app.js`, **after all routes**:

```js
// Global error handler
app.use((err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    success: false,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});
```

---

## How do I protect a generated CRUD route with auth?

Open the generated routes file and uncomment the auth middleware import:

```js
// Before:
// const { protect, restrictTo } = require('../middleware/auth.middleware');

// After:
const { protect, restrictTo } = require('../middleware/auth.middleware');

router.route('/').get(getAllProducts).post(protect, createProduct);
router
  .route('/:id')
  .patch(protect, updateProduct)
  .delete(protect, restrictTo('admin'), deleteProduct);
```

---

## How do I swap the in-memory AI chat history for Redis?

In `src/controllers/{provider}.controller.js`, replace the `Map` with Redis calls:

```js
// Remove this:
const histories = new Map();
const getHistory = (userId) => { /* ... */ };

// Replace with (using ioredis):
const Redis = require('ioredis');
const client = new Redis(process.env.REDIS_URL);

const getHistory = async (userId) => {
  const data = await client.get(`chat:${userId}`);
  return data ? JSON.parse(data) : [];
};

const saveHistory = async (userId, history) => {
  // 1-hour TTL — adjust as needed
  await client.setex(`chat:${userId}`, 3600, JSON.stringify(history));
};
```

:::info Production note
The in-memory `Map` is reset whenever your server restarts. For production, use Redis (or any persistent store) to preserve chat history across restarts and multiple server instances.
:::

---

## How do I make the Socket server work across multiple servers?

The `onlineUsers` Map is in-memory per server instance. For multi-server (horizontal scaling) deployments, use the Redis adapter:

```bash
npm install @socket.io/redis-adapter ioredis
```

```js
const { createAdapter } = require('@socket.io/redis-adapter');
const { createClient } = require('ioredis');

const pubClient = createClient({ url: process.env.REDIS_URL });
const subClient = pubClient.duplicate();

await Promise.all([pubClient.connect(), subClient.connect()]);
io.adapter(createAdapter(pubClient, subClient));
```

---

## Where do I mount the Stripe webhook route?

:::warning Stripe webhook needs raw body
The Stripe webhook **must** be mounted **before** `express.json()` in `app.js`, because Stripe's signature verification requires the raw (un-parsed) request body:

```js
// ✅ CORRECT — before express.json()
app.use(
  '/api/payment/stripe/webhook',
  express.raw({ type: 'application/json' }),
  require('./routes/stripe.routes'),
);

// Then your regular JSON parser:
app.use(express.json());
```

If you mount it after `express.json()`, Stripe signature verification will fail with a 400 error.
:::
