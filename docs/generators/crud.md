---
sidebar_position: 3
title: ⚙️ CRUD
description: Full CRUD API for any resource with an interactive field builder for Mongoose schema definition.
---

# ⚙️ CRUD Generator

## What it does

The CRUD generator creates a **full REST API** for any resource. Instead of writing the Mongoose schema by hand, an interactive field builder prompts you to define each field on the fly — name, type, required, and default value.

```bash
tekzee crud
# or: tekzee add crud
```

## Files generated

| File | Purpose |
|---|---|
| `src/models/{name}.model.js` | Mongoose schema built from your field prompts |
| `src/controllers/{name}.controller.js` | `getAll` (paginated), `getOne`, `create`, `update`, `delete` |
| `src/routes/{name}.routes.js` | RESTful routes with optional auth comments |

## Field types supported

| Type | Notes |
|---|---|
| `String` | — |
| `Number` | — |
| `Boolean` | — |
| `Date` | — |
| `ObjectId` | Auto-gets a `ref: 'ReferenceModel'` comment to fill in |

## Field options per field

- Type selection
- Required toggle
- Default value (optional)

## Example interactive session

```
Resource name: Product

Field name: title       → Type: String  | Required: yes
Field name: price       → Type: Number  | Required: yes | Default: 0
Field name: inStock     → Type: Boolean | Required: no  | Default: true
Field name: (blank)     → done
```

This generates a `Product` model, controller, and routes automatically.

## API routes generated

```
GET    /api/products           → get all (supports ?page=1&limit=10&sort=-createdAt)
GET    /api/products/:id       → get one
POST   /api/products           → create
PATCH  /api/products/:id       → update (only provided fields)
DELETE /api/products/:id       → delete
```

## Wire up in `app.js`

```js
const productRouter = require('./src/routes/product.routes');
app.use('/api/products', productRouter);
```

## Pagination & filtering

The generated `getAll` controller supports query parameters out of the box:

| Parameter | Example | Description |
|---|---|---|
| `page` | `?page=2` | Page number (default: 1) |
| `limit` | `?limit=20` | Items per page (default: 10) |
| `sort` | `?sort=-createdAt` | Sort field (prefix `-` for descending) |

## Protecting CRUD routes

The generated routes file includes commented-out auth middleware. To add auth protection, uncomment the import and add middleware to the routes:

```js
// Uncomment:
const { protect, restrictTo } = require('../middleware/auth.middleware');

// Then add protect to individual routes:
router.route('/').get(getAllProducts).post(protect, createProduct);
router
  .route('/:id')
  .patch(protect, updateProduct)
  .delete(protect, restrictTo('admin'), deleteProduct);
```

:::info Run once per resource
Run `tekzee crud` once for each resource (e.g., once for Product, once for Order). Each run creates a separate model + controller + routes file.
:::
