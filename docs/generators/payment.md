---
sidebar_position: 8
title: 💳 Payment
description: Complete payment integration with one-time payments, subscriptions, refunds, and webhooks for Stripe, Razorpay, and PayPal.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 💳 Payment Generator

## What it does

The Payment generator creates a **complete payment integration** with one-time payments, subscriptions, refunds, and HMAC-verified webhooks. Choose from Stripe, Razorpay, or PayPal — or generate all three.

```bash
tekzee payment
# or: tekzee add payment
```

## Supported providers

| Provider | One-time | Subscriptions | Refunds | Webhooks |
|---|---|---|---|---|
| **Stripe** | Payment Intents | Stripe Subscriptions API | ✅ | ✅ HMAC verified |
| **Razorpay** | Orders + verify signature | Razorpay Plans API | ✅ | ✅ HMAC verified |
| **PayPal** | Orders + capture | Billing Subscriptions API | ✅ | ✅ Event-based |

## Files generated (per provider)

| File | Purpose |
|---|---|
| `src/config/{provider}.js` | Provider client initialisation |
| `src/controllers/{provider}.controller.js` | All payment handlers |
| `src/routes/{provider}.routes.js` | Protected routes |

## Provider setup

<Tabs>
  <TabItem value="stripe" label="Stripe" default>

### Stripe

**Install dependency:**
```bash
npm install stripe
```

**API routes:**
```
POST   /api/payment/stripe/payment-intent          → create payment intent
POST   /api/payment/stripe/subscription            → create subscription
GET    /api/payment/stripe/subscription/:id        → get subscription
DELETE /api/payment/stripe/subscription/:id        → cancel subscription
POST   /api/payment/stripe/refund                  → refund payment
POST   /api/payment/stripe/webhook                 → Stripe webhook [raw body]
```

**Wire up in `app.js`:**
```js
// ⚠️ Webhook MUST be before express.json()
app.use(
  '/api/payment/stripe/webhook',
  express.raw({ type: 'application/json' }),
  require('./src/routes/stripe.routes'),
);

// Then the regular JSON parser:
app.use(express.json());

// Regular payment routes
const stripeRoutes = require('./src/routes/stripe.routes');
app.use('/api/payment/stripe', stripeRoutes);
```

**Environment variables:**
```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

:::warning Stripe webhook raw body
The Stripe webhook endpoint **must** be mounted before `express.json()`. Stripe's signature verification requires the raw, unparsed body. If it's parsed first, verification will fail with a 400 error.
:::

:::tip Testing webhooks locally
Use the Stripe CLI to forward webhooks to your local server:
```bash
stripe listen --forward-to localhost:3000/api/payment/stripe/webhook
```
:::

  </TabItem>
  <TabItem value="razorpay" label="Razorpay">

### Razorpay

**Install dependency:**
```bash
npm install razorpay
```

**API routes:**
```
POST   /api/payment/razorpay/order                 → create order
POST   /api/payment/razorpay/verify                → verify payment signature
POST   /api/payment/razorpay/subscription          → create subscription
GET    /api/payment/razorpay/subscription/:id      → get subscription
DELETE /api/payment/razorpay/subscription/:id      → cancel subscription
POST   /api/payment/razorpay/refund                → refund payment
POST   /api/payment/razorpay/webhook               → Razorpay webhook
```

**Wire up in `app.js`:**
```js
const razorpayRoutes = require('./src/routes/razorpay.routes');
app.use('/api/payment/razorpay', razorpayRoutes);
```

**Payment verification flow:**
```
1. Client calls POST /order → gets { orderId, amount, currency }
2. Client opens Razorpay checkout with orderId
3. On success, client calls POST /verify with:
   { razorpay_order_id, razorpay_payment_id, razorpay_signature }
4. Server verifies HMAC signature → confirms payment
```

**Environment variables:**
```env
RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=...
RAZORPAY_WEBHOOK_SECRET=...
```

  </TabItem>
  <TabItem value="paypal" label="PayPal">

### PayPal

**Install dependency:**
```bash
npm install @paypal/checkout-server-sdk
```

**API routes:**
```
POST   /api/payment/paypal/order                   → create order
POST   /api/payment/paypal/order/:orderId/capture  → capture payment
POST   /api/payment/paypal/subscription            → create subscription
DELETE /api/payment/paypal/subscription/:id        → cancel subscription
POST   /api/payment/paypal/refund                  → refund capture
POST   /api/payment/paypal/webhook                 → PayPal webhook
```

**Wire up in `app.js`:**
```js
const paypalRoutes = require('./src/routes/paypal.routes');
app.use('/api/payment/paypal', paypalRoutes);
```

**Payment capture flow:**
```
1. Client calls POST /order → gets { orderId, approvalUrl }
2. Client redirects user to approvalUrl (PayPal hosted page)
3. After approval, PayPal redirects to PAYPAL_RETURN_URL
4. Server calls POST /order/:orderId/capture → confirms payment
```

**Environment variables:**
```env
PAYPAL_CLIENT_ID=...
PAYPAL_CLIENT_SECRET=...
PAYPAL_WEBHOOK_ID=...
PAYPAL_RETURN_URL=http://localhost:3000/payment/success
PAYPAL_CANCEL_URL=http://localhost:3000/payment/cancel
```

:::info Sandbox vs production
The generated config uses the PayPal sandbox environment (`api-m.sandbox.paypal.com`) by default. Switch to production by changing `Environment.Sandbox` to `Environment.Production` in `src/config/paypal.js`.
:::

  </TabItem>
</Tabs>

## Common payment patterns

### One-time payment (Stripe example)

```js
// 1. Create payment intent
const response = await fetch('/api/payment/stripe/payment-intent', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ amount: 4999, currency: 'usd' }), // $49.99
});
const { clientSecret } = await response.json();

// 2. Confirm payment on the client with Stripe.js
const { error } = await stripe.confirmCardPayment(clientSecret, {
  payment_method: { card: cardElement },
});
```

### Webhook events to handle

| Provider | Events to handle |
|---|---|
| Stripe | `payment_intent.succeeded`, `invoice.payment_succeeded`, `customer.subscription.deleted` |
| Razorpay | `payment.captured`, `subscription.activated`, `refund.processed` |
| PayPal | `PAYMENT.CAPTURE.COMPLETED`, `BILLING.SUBSCRIPTION.ACTIVATED` |
