# QuickLink — URL Shortener

Full-stack app: Express + MongoDB API in `server/`, React + Tailwind + Framer Motion client in `client/`.

```
quicklink-app/
  server/     Express API (auth, shorten, redirect, analytics, delete)
  client/     React SPA (landing page, dashboard, auth pages)
  package.json   root scripts to run both together
```

## Quick start

```bash
npm run install:all      # installs deps in both server/ and client/
cp server/.env.example server/.env   # fill in JWT_SECRET, MONGO_URI, etc.
cp client/.env.example client/.env   # points the client at the API

npm run dev               # runs server (port 8002) and client (port 5173) together
```

Then open http://localhost:5173.

Individual pieces, if you'd rather run them separately:
```bash
npm run dev:server        # just the API
npm run dev:client        # just the React app
```

## Requirements
- Node 18+
- A running MongoDB instance (local, or a connection string in `server/.env`'s `MONGO_URI`)

## Where things live
- **API details, endpoint table, and the list of backend bugs that were fixed:** `server/README.md`
- **Component structure, design tokens, and frontend notes:** `client/README.md`

## Production build
```bash
npm run build:client      # outputs client/dist — serve as a static site (Vercel, Netlify, etc.)
npm run start:server       # runs the API with plain node (no nodemon)
```
Deploy the API and the static client separately (or put a reverse proxy in front of both); just make sure `client/.env`'s `VITE_API_URL` and `server/.env`'s `CLIENT_ORIGIN` point at each other's real URLs in production.
