---
sidebar_position: 5
title: 📁 File Upload
description: File upload system with Multer for Local Disk, Cloudinary CDN, and AWS S3.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 📁 File Upload Generator

## What it does

The File Upload generator creates a complete **file upload system** with per-provider storage, file filtering, size limits, and delete support. Multer handles the multipart parsing; the provider-specific storage engine handles where the file lands.

```bash
tekzee upload
# or: tekzee add upload
```

## Supported providers

| Provider | Storage | Notes |
|---|---|---|
| **Local Disk** | Server filesystem | Path traversal protected on delete |
| **Cloudinary** | Cloudinary CDN | Auto-optimised via `quality: auto, fetch_format: auto` |
| **AWS S3** | AWS S3 Bucket | Uses AWS SDK v3 (`@aws-sdk/client-s3`) |

## Features

| Feature | Description |
|---|---|
| Single file upload | `POST /single` — form-data field: `"file"` |
| Multiple files upload | `POST /multiple` — form-data field: `"files"` |
| Image-only validation | Restricts to JPEG, PNG, WEBP, GIF |
| File size limits | Configurable via `MAX_FILE_SIZE_MB` env var |
| Delete file | `DELETE /:filename` / `/:publicId` / `/:key` |

## Files generated

| File | Purpose |
|---|---|
| `src/config/{provider}.js` | Multer + provider storage config |
| `src/controllers/{provider}.upload.controller.js` | Upload + delete handlers |
| `src/routes/{provider}.upload.routes.js` | Routes with inline Multer error handler |

## API routes generated

```
POST   /api/upload/{provider}/single      → upload one file
POST   /api/upload/{provider}/multiple    → upload multiple files
DELETE /api/upload/local/:filename        → delete local file
DELETE /api/upload/cloudinary/:publicId   → delete from Cloudinary
DELETE /api/upload/s3/:key               → delete from S3
```

## Provider setup

<Tabs>
  <TabItem value="local" label="Local Disk" default>

### Local Disk

Stores files on the server's filesystem under the `uploads/` directory.

**Install dependency:**
```bash
npm install multer
```

**Wire up in `app.js`:**
```js
// Serve the uploads folder as static files
app.use('/uploads', express.static('uploads'));

const uploadRoutes = require('./src/routes/local.upload.routes');
app.use('/api/upload/local', uploadRoutes);
```

**Environment variables:**
```env
UPLOAD_DIR=uploads
MAX_FILE_SIZE_MB=5
MAX_FILES=10
```

:::warning Serving uploaded files
Don't forget to mount `express.static('uploads')` — otherwise uploaded files won't be accessible via HTTP.
:::

  </TabItem>
  <TabItem value="cloudinary" label="Cloudinary">

### Cloudinary

Uploads files to Cloudinary CDN with automatic image optimisation.

**Install dependencies:**
```bash
npm install multer multer-storage-cloudinary cloudinary
```

**Wire up in `app.js`:**
```js
const uploadRoutes = require('./src/routes/cloudinary.upload.routes');
app.use('/api/upload/cloudinary', uploadRoutes);
```

**Environment variables:**
```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLOUDINARY_FOLDER=uploads
MAX_FILE_SIZE_MB=10
MAX_FILES=10
```

:::tip Auto-optimisation
The generated Cloudinary config uses `quality: 'auto'` and `fetch_format: 'auto'` — Cloudinary will serve WebP to supporting browsers automatically, reducing file sizes by 30–80%.
:::

  </TabItem>
  <TabItem value="s3" label="AWS S3">

### AWS S3

Uploads files to an AWS S3 bucket using the AWS SDK v3.

**Install dependencies:**
```bash
npm install multer multer-s3 @aws-sdk/client-s3
```

**Wire up in `app.js`:**
```js
const uploadRoutes = require('./src/routes/s3.upload.routes');
app.use('/api/upload/s3', uploadRoutes);
```

**Environment variables:**
```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key_id
AWS_SECRET_ACCESS_KEY=your_secret_access_key
AWS_S3_BUCKET=your_bucket_name
MAX_FILE_SIZE_MB=50
MAX_FILES=10
```

:::info IAM permissions
Your IAM user needs `s3:PutObject`, `s3:GetObject`, and `s3:DeleteObject` permissions on your bucket. For uploads to be publicly readable, configure your bucket policy accordingly or use pre-signed URLs.
:::

  </TabItem>
</Tabs>

## Multer error handling

:::info Automatic Multer error handling
Every routes file includes a `handleMulterError` middleware that catches `LIMIT_FILE_SIZE`, `LIMIT_FILE_COUNT`, and `LIMIT_UNEXPECTED_FILE` errors and returns clean `400` JSON responses. These errors won't hit your global error handler as unformatted crashes.
:::

```js
// This is already included in the generated routes file:
const handleMulterError = (err, req, res, next) => {
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ message: `File too large. Max size: ${process.env.MAX_FILE_SIZE_MB}MB` });
  }
  if (err.code === 'LIMIT_FILE_COUNT') {
    return res.status(400).json({ message: `Too many files. Max: ${process.env.MAX_FILES}` });
  }
  if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    return res.status(400).json({ message: 'Unexpected field name. Use "file" or "files".' });
  }
  next(err);
};
```
