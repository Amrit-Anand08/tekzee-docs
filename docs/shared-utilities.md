---
sidebar_position: 5
title: Shared Utilities
description: The fileUtils.js shared utility used by all Tekzee generators for safe file creation and .env appending.
---

# 🔧 Shared Utilities

## `utils/fileUtils.js`

All generators use this single utility to write files safely. You don't call it directly in your project — it's an internal utility used by the CLI.

### API

```js
const { createFileWithDirs } = require('../utils/fileUtils');

const { status } = createFileWithDirs('path/to/file.js', content);
// status → "created" | "appended" | "skipped"
```

### Behaviour

| Behaviour | Detail |
|---|---|
| **Auto-creates directories** | Calls `mkdirSync({ recursive: true })` — you never need to pre-create parent folders |
| **`.env` append mode** | For `.env` files: appends new keys instead of overwriting — existing values are never lost |
| **Windows-safe** | Normalises `\r\n` → `\n` before comparing `.env` keys |
| **Partial-match safe** | Uses `^KEY\s*=` regex to avoid false-positive key matches (e.g. `DB_URL` won't match `MONGO_DB_URL`) |
| **Returns status** | Returns `{ status }` — the caller (generator) owns the log output |
| **Error handling** | Wraps everything in `try/catch` and throws a descriptive error on failure |

### Status values

| Status | Meaning |
|---|---|
| `"created"` | New file written successfully |
| `"appended"` | `.env` keys appended to existing file |
| `"skipped"` | Key already exists in `.env` — nothing written |

### Summary output

After all files are written, each generator prints a summary like:

```
✅ Created  : src/models/user.model.js
✅ Created  : src/controllers/auth.controller.js
✅ Appended : .env
⏭️  Skipped  : .env (JWT_SECRET already exists)
```

## Generated file conventions

All generators follow these conventions so files work together without manual glue:

| Convention | Detail |
|---|---|
| **Auth middleware** | Always at `src/middleware/auth.middleware.js`, exports `protect` and `restrictTo` |
| **Route mounting** | All routes mounted under `/api/{feature}/{provider}` |
| **Error propagation** | All async handlers call `next(error)` — compatible with a global error handler |
| **Upload field names** | Always `"file"` (single) and `"files"` (multiple) as form-data field names |
| **AI history** | Stored in `Map<userId, messages[]>` — swap with Redis for production |
| **`.env` append** | Running multiple generators never overwrites existing `.env` keys |
| **Status summary** | Every generator prints Created / Appended / Skipped / Failed counts after writing |

## Global error handler

Generated code uses `next(error)` throughout. Add this to the bottom of your `app.js` (after all routes) to handle them:

```js
// Global error handler — add AFTER all routes in app.js
app.use((err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    success: false,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});
```
