---
sidebar_position: 7
title: 🔌 Socket
description: Real-time server with rooms, private messaging, and online presence using Socket.io or native ws.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 🔌 Socket Generator

## What it does

The Socket generator creates a **real-time server** with rooms, private messaging, online presence tracking, and broadcast support. Choose between Socket.io (recommended) or the native `ws` library.

```bash
tekzee socket
# or: tekzee add socket
```

## Technology options

| Option | Best for |
|---|---|
| **Socket.io** | Most projects — auto-reconnect, rooms, fallback transports |
| **Native ws** | Lightweight use cases, minimal overhead |

## Integration modes

| Mode | Description |
|---|---|
| **Standalone** | Generates its own `server.js` entry point |
| **Plugin** | Exports a `createSocketServer(app)` function to plug into existing Express app |

## Files generated

| File | Purpose |
|---|---|
| `src/config/socket.io.js` or `src/config/ws.js` | Server + CORS setup |
| `src/socket/socket.io.handler.js` or `src/socket/ws.handler.js` | All event handlers |
| `server.js` | Entry point (standalone mode only) |

## Technology setup

<Tabs>
  <TabItem value="socketio" label="Socket.io" default>

### Socket.io

The most popular real-time library for Node.js — supports rooms, namespaces, auto-reconnect, and fallback transports.

**Install dependency:**
```bash
npm install socket.io
```

**Plugin mode — wire up in `server.js`:**
```js
const express = require('express');
const http = require('http');
const { createSocketServer } = require('./src/config/socket.io');

const app = require('./src/app');
const server = http.createServer(app);

// Attach Socket.io to the HTTP server
createSocketServer(server);

server.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on port ${process.env.PORT || 3000}`);
});
```

**Client-side example:**
```html
<script src="/socket.io/socket.io.js"></script>
<script>
  const socket = io('http://localhost:3000');

  // Register as a user
  socket.emit('user:register', { userId: 'user_123' });

  // Join a room
  socket.emit('room:join', { room: 'general' });

  // Send a message
  socket.emit('room:message', { room: 'general', message: 'Hello!' });

  // Receive messages
  socket.on('room:message', ({ from, message }) => {
    console.log(`${from}: ${message}`);
  });
</script>
```

**Environment variables:**
```env
CLIENT_URL=http://localhost:5173
```

  </TabItem>
  <TabItem value="ws" label="Native ws">

### Native ws

The `ws` package is the lightest WebSocket implementation for Node.js. Ideal when you don't need Socket.io's extras (rooms, namespaces, auto-reconnect).

**Install dependency:**
```bash
npm install ws
```

**Plugin mode — wire up in `server.js`:**
```js
const express = require('express');
const http = require('http');
const { createSocketServer } = require('./src/config/ws');

const app = require('./src/app');
const server = http.createServer(app);

createSocketServer(server);

server.listen(process.env.PORT || 3000);
```

**Client-side example:**
```js
const ws = new WebSocket('ws://localhost:3000');

ws.onopen = () => {
  ws.send(JSON.stringify({ event: 'user:register', userId: 'user_123' }));
  ws.send(JSON.stringify({ event: 'room:join', room: 'general' }));
};

ws.onmessage = (event) => {
  const { event: evt, ...data } = JSON.parse(event.data);
  console.log(evt, data);
};
```

**Environment variables:**
```env
CLIENT_URL=http://localhost:5173
```

  </TabItem>
</Tabs>

## Supported events

### Client → Server

| Event | Payload | Description |
|---|---|---|
| `user:register` | `{ userId }` | Register user for online tracking + private messaging |
| `room:join` | `{ room }` | Join a named room |
| `room:leave` | `{ room }` | Leave a named room |
| `room:message` | `{ room, message }` | Send message to everyone in a room |
| `private:message` | `{ toUserId, message }` | Send direct message to a user |
| `broadcast` | `{ message }` | Send to all connected clients |

### Server → Client

| Event | Description |
|---|---|
| `user:online` / `user:offline` | Presence updates |
| `room:joined` / `room:left` | Room membership confirmation |
| `room:message` | Incoming room message |
| `private:message` | Incoming direct message |
| `private:sent` / `private:failed` | DM delivery confirmation |
| `broadcast` | Global message from another client |

:::info Production: use Redis adapter
The `onlineUsers` Map is in-memory. For multi-server deployments, replace it with a Redis adapter:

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
:::
