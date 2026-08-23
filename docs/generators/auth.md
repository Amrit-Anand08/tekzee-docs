---
sidebar_position: 2
title: 🔐 Auth
description: JWT authentication with bcrypt, cookie-based tokens, and role-based access control.
---

# 🔐 Auth Generator

## What it does

The Auth generator creates a complete **JWT authentication system** with bcrypt password hashing, cookie-based tokens, and role-based access control — ready to protect any route in your application.

```bash
tekzee auth
# or: tekzee add auth
```

## Files generated

| File | Purpose |
|---|---|
| `src/models/user.model.js` | Mongoose user schema with bcrypt pre-save hook |
| `src/controllers/auth.controller.js` | `register`, `login`, `getMe`, `logout` |
| `src/middleware/auth.middleware.js` | `protect` + `restrictTo(...roles)` middleware |
| `src/routes/auth.routes.js` | Public + protected route setup |
| `.env` | `JWT_SECRET`, `JWT_EXPIRES_IN`, `MONGO_URI` |

## API routes generated

```
POST   /api/auth/register   → create account (name, email, password)
POST   /api/auth/login      → login (email, password)
GET    /api/auth/me         → get current user  [protected]
POST   /api/auth/logout     → clear token cookie [protected]
```

## Wire up in `app.js`

```js
const cookieParser = require('cookie-parser');
app.use(cookieParser());

const authRoutes = require('./routes/auth.routes');
app.use('/api/auth', authRoutes);
```

## Using `protect` in other routes

```js
const { protect, restrictTo } = require('../middleware/auth.middleware');

// Require login
router.get('/dashboard', protect, getMe);

// Require login + admin role
router.delete('/user/:id', protect, restrictTo('admin'), deleteUser);
```

## How it works

### Password hashing
The `user.model.js` includes a **pre-save hook** that automatically hashes the password with bcrypt before saving. You never store plain-text passwords.

### Token flow
1. On login, a JWT is signed with `JWT_SECRET` and set as an **HttpOnly cookie**.
2. The `protect` middleware reads the cookie (or `Authorization: Bearer <token>` header), verifies it, and attaches `req.user`.
3. On logout, the cookie is cleared.

### Role-based access
`restrictTo(...roles)` is a middleware factory — call it with any roles you want to allow:

```js
restrictTo('admin', 'moderator')
```

## Environment variables

```env
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
```

:::tip JWT_SECRET strength
Use a long random string for `JWT_SECRET` in production. Generate one with:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```
:::
