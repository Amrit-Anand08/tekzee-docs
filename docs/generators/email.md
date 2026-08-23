---
sidebar_position: 4
title: 📧 Email
description: Email service with responsive HTML templates for Nodemailer, Resend, and SendGrid.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 📧 Email Generator

## What it does

The Email generator creates a full **email service** with responsive HTML templates, a service layer, controller, and routes. Pick your provider and you get everything wired up — from the SMTP transporter to ready-to-call `sendWelcomeEmail()` functions.

```bash
tekzee email
# or: tekzee add email
```

## Supported providers

| Provider | Notes |
|---|---|
| **Nodemailer** | Works with any SMTP — Gmail, Mailtrap, custom server |
| **Resend** | Modern API-based email, great developer experience |
| **SendGrid** | Enterprise-grade, high deliverability |

## Email templates included

| Template | Variables |
|---|---|
| **Welcome** | `name`, `APP_NAME`, `LOGIN_URL` |
| **Password Reset** | `name`, `RESET_URL`, `EXPIRES_IN` |
| **Email Verification** | `name`, `VERIFY_URL`, `EXPIRES_IN` |
| **Generic / Custom** | `name`, `SUBJECT`, `HEADING`, `BODY`, `CTA_URL`, `CTA_TEXT` |

All templates use a shared `{{KEY}}` placeholder system — no templating library needed.

## Files generated

| File | Purpose |
|---|---|
| `src/templates/email/*.html.js` | Responsive HTML email templates (shared across providers) |
| `src/config/{provider}.js` | Provider client / transporter |
| `src/services/{provider}.service.js` | `sendEmail`, `sendWelcomeEmail`, `sendPasswordResetEmail`, etc. |
| `src/controllers/{provider}.email.controller.js` | HTTP handlers |
| `src/routes/{provider}.email.routes.js` | Protected routes |

## API routes generated

```
POST /api/email/send             → raw email          (to, subject, html)
POST /api/email/welcome          → welcome email      (to, name)
POST /api/email/password-reset   → reset email        (to, name, resetUrl)
POST /api/email/verify           → verification email (to, name, verifyUrl)
POST /api/email/custom           → generic email      (to, subject, body)
```

## Provider setup

<Tabs>
  <TabItem value="nodemailer" label="Nodemailer" default>

### Nodemailer (SMTP)

Works with any SMTP server — Gmail, Mailtrap, custom.

**Install dependency:**
```bash
npm install nodemailer
```

**Wire up in `app.js`:**
```js
const emailRoutes = require('./src/routes/nodemailer.email.routes');
app.use('/api/email', emailRoutes);
```

**Using the service in auth flows:**
```js
const { sendPasswordResetEmail } = require('../services/nodemailer.service');

await sendPasswordResetEmail({
  to: user.email,
  name: user.name,
  resetUrl: `${process.env.APP_URL}/reset-password?token=${token}`,
  expiresIn: '15 minutes',
});
```

**Environment variables:**
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_specific_password
EMAIL_FROM=no-reply@example.com
APP_NAME=MyApp
APP_URL=http://localhost:3000
```

:::tip Gmail App Password
For Gmail, use an **App Password** (not your account password). Go to Google Account → Security → 2-Step Verification → App passwords.
:::

  </TabItem>
  <TabItem value="resend" label="Resend">

### Resend

A modern, developer-friendly email API. Excellent DX and generous free tier.

**Install dependency:**
```bash
npm install resend
```

**Wire up in `app.js`:**
```js
const emailRoutes = require('./src/routes/resend.email.routes');
app.use('/api/email', emailRoutes);
```

**Using the service:**
```js
const { sendWelcomeEmail } = require('../services/resend.service');

await sendWelcomeEmail({
  to: user.email,
  name: user.name,
});
```

**Environment variables:**
```env
RESEND_API_KEY=re_...
EMAIL_FROM=no-reply@yourdomain.com
APP_NAME=MyApp
APP_URL=http://localhost:3000
```

:::info Domain verification
Resend requires you to verify a sending domain for production. You can use the Resend sandbox for testing.
:::

  </TabItem>
  <TabItem value="sendgrid" label="SendGrid">

### SendGrid

Enterprise-grade email with high deliverability and detailed analytics.

**Install dependency:**
```bash
npm install @sendgrid/mail
```

**Wire up in `app.js`:**
```js
const emailRoutes = require('./src/routes/sendgrid.email.routes');
app.use('/api/email', emailRoutes);
```

**Using the service:**
```js
const { sendPasswordResetEmail } = require('../services/sendgrid.service');

await sendPasswordResetEmail({
  to: user.email,
  name: user.name,
  resetUrl: `${process.env.APP_URL}/reset?token=${token}`,
  expiresIn: '15 minutes',
});
```

**Environment variables:**
```env
SENDGRID_API_KEY=SG....
EMAIL_FROM=no-reply@yourdomain.com
APP_NAME=MyApp
APP_URL=http://localhost:3000
```

:::info Sender authentication
SendGrid requires sender identity verification. Set up either a verified sender email address or a verified sending domain in your SendGrid account.
:::

  </TabItem>
</Tabs>

## Using the service directly (recommended for auth flows)

Rather than hitting the HTTP endpoint, call the service function directly inside your controllers:

```js
const { sendPasswordResetEmail } = require('../services/nodemailer.service');

// Inside your auth controller:
await sendPasswordResetEmail({
  to: user.email,
  name: user.name,
  resetUrl: `${process.env.APP_URL}/reset-password?token=${token}`,
  expiresIn: '15 minutes',
});
```
