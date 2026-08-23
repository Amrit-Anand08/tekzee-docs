---
sidebar_position: 4
title: Project Structure
description: The internal file structure of the tekzee CLI codebase.
---

# 📂 Project Structure

This page describes the internal structure of the **tekzee CLI itself** — useful if you want to understand how it works or contribute to it.

```
tekzee/
├── index.js                  ← CLI entry point (menus + routing)
├── package.json
├── generators/
│   ├── generateStartup.js    ← Express + MongoDB boilerplate
│   ├── generateAuth.js       ← JWT auth (model, controller, middleware, routes)
│   ├── generateCrud.js       ← Dynamic CRUD with interactive field builder
│   ├── generateEmail.js      ← Email service (Nodemailer, Resend, SendGrid)
│   ├── generateUpload.js     ← File uploads (Local, Cloudinary, AWS S3)
│   ├── generateAi.js         ← AI chat integration (4 providers)
│   ├── generateSocket.js     ← Real-time (Socket.io or native ws)
│   └── generatePayment.js    ← Payment integration (Stripe, Razorpay, PayPal)
└── utils/
    └── fileUtils.js          ← Safe file writer with .env append logic
```

## What each part does

### `index.js`
The CLI entry point. It reads command-line arguments and routes to the correct generator. When called with no arguments, it presents the interactive menu via `inquirer`.

### `generators/`
Each file in this directory is a self-contained generator. A generator:

1. Presents provider/feature checkboxes to the user.
2. Builds file content strings from templates.
3. Calls `createFileWithDirs` from `fileUtils.js` to write each file.
4. Prints a summary of created / appended / skipped / failed files.

### `utils/fileUtils.js`
A shared utility used by every generator. See [Shared Utilities](./shared-utilities) for the full API reference.

## Generated project structure

When you run generators inside **your project**, files are written like this:

```
your-project/
├── server.js                         ← Startup generator
├── src/
│   ├── app.js                        ← Startup generator
│   ├── config/
│   │   ├── db.js                     ← Startup generator
│   │   ├── nodemailer.js             ← Email generator
│   │   ├── cloudinary.js             ← Upload generator
│   │   ├── openai.js                 ← AI generator
│   │   ├── stripe.js                 ← Payment generator
│   │   └── socket.io.js              ← Socket generator
│   ├── models/
│   │   ├── user.model.js             ← Auth generator
│   │   └── {resource}.model.js       ← CRUD generator
│   ├── controllers/
│   │   ├── auth.controller.js        ← Auth generator
│   │   ├── {resource}.controller.js  ← CRUD generator
│   │   └── openai.controller.js      ← AI generator
│   ├── middleware/
│   │   ├── auth.middleware.js        ← Auth generator
│   │   └── aiError.middleware.js     ← AI generator
│   ├── routes/
│   │   ├── auth.routes.js            ← Auth generator
│   │   ├── {resource}.routes.js      ← CRUD generator
│   │   └── openai.routes.js          ← AI generator
│   ├── services/
│   │   └── nodemailer.service.js     ← Email generator
│   ├── templates/
│   │   └── email/                    ← Email generator HTML templates
│   └── socket/
│       └── socket.io.handler.js      ← Socket generator
└── .env                              ← Appended by every generator
```
