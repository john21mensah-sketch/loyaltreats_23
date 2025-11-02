# LoyaltyEats - Fullstack Scaffold

This repository contains a simple fullstack scaffold for the LoyaltyEats app.

Frontend:
- Vite + React + TypeScript
- React Query for server state
- Axios API client

Backend:
- Express + TypeScript
- In-memory stores for demo (points, rewards, follows, messages)

How to run:

1. Install frontend deps:
   ```bash
   npm install
   ```

2. Start backend (in another terminal):
   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. Start frontend:
   ```bash
   npm run dev
   ```

API runs on http://localhost:4000 by default.

Notes:
- This is a demo scaffold. Replace in-memory stores with a real DB and add authentication for production.
- Do not commit real API keys. Use env variables for secrets.
