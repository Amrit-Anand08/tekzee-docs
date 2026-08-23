---
sidebar_position: 1
title: 🚀 Startup
description: Scaffold a fresh Express + MongoDB server with everything wired up and ready to run.
---

# 🚀 Startup Generator

## What it does

The Startup generator scaffolds a fresh **Express + MongoDB** server with everything wired up and ready to run — app entry point, database connection, environment config, and project files, all in one pass.

```bash
tekzee startup
```

## Files generated

| File | Purpose |
|---|---|
| `server.js` | Entry point — starts the HTTP server |
| `src/app.js` | Express app — middleware, routes, DB connection |
| `src/config/db.js` | Mongoose connection with error handling |
| `.env` | `PORT` and `MONGO_URI` |
| `package.json` | Pre-filled with express, mongoose, dotenv, nodemon |
| `.gitignore` | Ignores `node_modules/`, `.env`, `dist/` |

## Quick start after generating

```bash
# Install dependencies
npm install

# Start the server
node server.js

# Or with hot reload (recommended for development)
npx nodemon server.js
```

## What's inside `src/app.js`

The generated `app.js` includes:

- `express.json()` and `express.urlencoded()` body parsers
- CORS headers
- Database connection call via `connectDB()`
- A health-check route at `GET /`
- Placeholder for your route imports

## What's inside `src/config/db.js`

```js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
```

## Environment variables

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/your_db_name
```

:::tip Run Startup first
Always run the Startup generator before any other generator in a new project. Other generators assume Express and Mongoose are already configured.
:::
