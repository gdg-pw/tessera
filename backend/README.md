# backend

The game server. It checks and stores pixels and sends them to everyone on the canvas.

- `src/main/java/pl/gdgpw/tessera/canvas/`: canvases and placing pixels
- `src/main/java/pl/gdgpw/tessera/ws/`: WebSocket messages
- `src/main/java/pl/gdgpw/tessera/organizer/`: accounts, canvas creator and moderation
- `src/main/resources/redis/`: Lua script for Redis
- `src/test/java/pl/gdgpw/tessera/`: tests
