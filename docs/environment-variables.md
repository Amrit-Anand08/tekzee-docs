---
sidebar_position: 6
title: Environment Variables
description: Complete reference of all .env keys used across Tekzee generators.
---

# 🌍 Environment Variables

Complete reference of all `.env` keys used across Tekzee generators. Each generator appends only the keys it needs — existing keys are never overwritten.

:::tip Safe to run multiple generators
The `.env` append logic checks for existing keys before writing. Running `tekzee auth` and then `tekzee email` will never duplicate or overwrite each other's keys.
:::

## Core

```env
PORT=3000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/your_db_name
```

| Key | Generator | Description |
|---|---|---|
| `PORT` | Startup | HTTP server port |
| `NODE_ENV` | Startup | `development` or `production` |
| `MONGO_URI` | Startup | MongoDB connection string |

## Auth

```env
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
```

| Key | Description |
|---|---|
| `JWT_SECRET` | Secret used to sign JWT tokens — keep this long and random |
| `JWT_EXPIRES_IN` | Token lifetime, e.g. `7d`, `24h`, `60m` |

## AI

```env
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
GEMINI_API_KEY=...
GROQ_API_KEY=gsk_...
```

| Key | Provider |
|---|---|
| `OPENAI_API_KEY` | OpenAI (GPT-4o, GPT-3.5, etc.) |
| `ANTHROPIC_API_KEY` | Anthropic (Claude) |
| `GEMINI_API_KEY` | Google Gemini |
| `GROQ_API_KEY` | Groq (Llama, Mixtral, Gemma) |

## Socket

```env
CLIENT_URL=http://localhost:5173
```

| Key | Description |
|---|---|
| `CLIENT_URL` | Allowed CORS origin for the WebSocket server |

## Payment

```env
# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Razorpay
RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=...
RAZORPAY_WEBHOOK_SECRET=...

# PayPal
PAYPAL_CLIENT_ID=...
PAYPAL_CLIENT_SECRET=...
PAYPAL_WEBHOOK_ID=...
PAYPAL_RETURN_URL=http://localhost:3000/payment/success
PAYPAL_CANCEL_URL=http://localhost:3000/payment/cancel
```

| Key | Provider | Description |
|---|---|---|
| `STRIPE_SECRET_KEY` | Stripe | Server-side secret key |
| `STRIPE_PUBLISHABLE_KEY` | Stripe | Client-side publishable key |
| `STRIPE_WEBHOOK_SECRET` | Stripe | Webhook signature secret from Stripe Dashboard |
| `RAZORPAY_KEY_ID` | Razorpay | API key ID |
| `RAZORPAY_KEY_SECRET` | Razorpay | API key secret |
| `RAZORPAY_WEBHOOK_SECRET` | Razorpay | Webhook signature secret |
| `PAYPAL_CLIENT_ID` | PayPal | OAuth client ID |
| `PAYPAL_CLIENT_SECRET` | PayPal | OAuth client secret |
| `PAYPAL_WEBHOOK_ID` | PayPal | Webhook ID from PayPal Developer Dashboard |
| `PAYPAL_RETURN_URL` | PayPal | Redirect URL after successful payment |
| `PAYPAL_CANCEL_URL` | PayPal | Redirect URL after cancelled payment |

## Email

```env
APP_NAME=MyApp
APP_URL=http://localhost:3000
EMAIL_FROM=no-reply@example.com

# Nodemailer (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_smtp_password

# Resend
RESEND_API_KEY=re_...

# SendGrid
SENDGRID_API_KEY=SG....
```

| Key | Description |
|---|---|
| `APP_NAME` | Your app name — used in email templates |
| `APP_URL` | Your app base URL — used to build links in emails |
| `EMAIL_FROM` | Sender address for all outgoing emails |
| `SMTP_HOST` | SMTP server hostname (Nodemailer) |
| `SMTP_PORT` | SMTP port — `587` (TLS) or `465` (SSL) |
| `SMTP_USER` | SMTP username / email address |
| `SMTP_PASS` | SMTP password or app-specific password |
| `RESEND_API_KEY` | API key from resend.com |
| `SENDGRID_API_KEY` | API key from SendGrid |

## File Upload

```env
UPLOAD_DIR=uploads
MAX_FILE_SIZE_MB=5
MAX_FILES=10

# Cloudinary
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
CLOUDINARY_FOLDER=uploads

# AWS S3
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=your_bucket_name
```

| Key | Provider | Description |
|---|---|---|
| `UPLOAD_DIR` | Local | Local directory for uploaded files (default: `uploads`) |
| `MAX_FILE_SIZE_MB` | All | Maximum file size in MB |
| `MAX_FILES` | All | Maximum number of files per multi-upload request |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary | Your Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary | Cloudinary API secret |
| `CLOUDINARY_FOLDER` | Cloudinary | Target folder in your Cloudinary account |
| `AWS_REGION` | S3 | AWS region of your S3 bucket |
| `AWS_ACCESS_KEY_ID` | S3 | AWS IAM access key ID |
| `AWS_SECRET_ACCESS_KEY` | S3 | AWS IAM secret access key |
| `AWS_S3_BUCKET` | S3 | S3 bucket name |
