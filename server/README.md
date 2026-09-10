# QuickLink Backend — Fixed

## Setup
```bash
npm install
cp .env.example .env   # then fill in JWT_SECRET etc.
npm run dev            # nodemon, or `npm start` for plain node
```

## What changed vs. the original

- Fixed the `:shortsId` / `:shortId` param mismatch that silently broke `/url/analytics/:shortId`.
- Fixed `models/user.js`: removed a broken import (`applyTimestamps` from `url.js`, which doesn't exist) and fixed `Timestamps: true` → `timestamps: true` (Mongoose ignores the capitalized option, so `createdAt` was never being set).
- Added `bcryptjs` password hashing and a real login endpoint (`POST /user/login`) issuing a JWT; signup now also returns a JWT (`POST /user/signup`).
- Added `middleware/auth.js` (`requireAuth`) protecting link creation/deletion.
- Added URL format validation (only `http:`/`https:` accepted) to close the stored-open-redirect gap.
- Added a `DELETE /url/:shortId` endpoint with an ownership check (needed for the dashboard's delete action).
- Added centralized error handling (`middleware/errorHandler.js`, `ApiError.js`, `asyncHandler.js`) so Mongo duplicate-key/validation errors return clean JSON instead of leaking stack traces.
- Added `dotenv`, `cors`, `morgan`, and `express-rate-limit`; moved the Mongo URI/PORT/JWT secret into `.env`.
- Dropped EJS server-side rendering in favor of a pure JSON API, since the frontend is now a separate React app (`home.ejs`/`signup.ejs` had their own bugs — an empty signup template and an EJS output tag bug — and don't make sense once the UI lives in React).
- Pinned `mongoose` to `^8.9.5` and `express` to `^4.21.2` — the original `package.json` listed `mongoose@^9.6.2`, a version that doesn't exist on npm, and an early `express@5.x`, which has less mature middleware compatibility than 4.x. Please double check current stable versions before installing, since this is a fast-moving ecosystem.

## API summary

| Method | Path                       | Auth | Description                  |
|--------|----------------------------|------|-------------------------------|
| POST   | `/user/signup`             | —    | Create account, returns JWT   |
| POST   | `/user/login`              | —    | Log in, returns JWT           |
| GET    | `/url`                     | —    | List URLs (own, if logged in) |
| POST   | `/url`                     | ✅   | Shorten a URL                 |
| GET    | `/url/:shortId`            | —    | Redirect + log a visit        |
| GET    | `/url/analytics/:shortId`  | —    | Click analytics for a link    |
| DELETE | `/url/:shortId`            | ✅   | Delete a link you own         |
