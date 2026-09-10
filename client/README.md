# QuickLink Frontend

Modern SaaS-quality UI for the QuickLink URL shortener — React + Tailwind CSS + Framer Motion + lucide-react.

## Setup
```bash
npm install
cp .env.example .env   # point VITE_API_URL at your backend
npm run dev
```

## Folder structure
```
src/
  components/
    ui/              Button, Input, Card, Badge — shadcn-style primitives
    Navbar.jsx        Nav + responsive mobile menu
    Hero.jsx          Gradient hero section
    HeroTerminal.jsx  Signature animated "typing" demo card
    ShortenForm.jsx   URL input with validation + loading state
    ResultCard.jsx    Original/short URL + copy/QR/visit actions
    SearchFilter.jsx  Dashboard search + sort controls
    URLTable.jsx      Dashboard links table with delete action
    AuthLayout.jsx    Shared card wrapper for Login/Signup
    Footer.jsx
    Logo.jsx
    ThemeToggle.jsx
  pages/
    Home.jsx
    Dashboard.jsx
    Login.jsx
    Signup.jsx
    Pricing.jsx
  hooks/
    useTheme.js       Light/dark mode with localStorage persistence
  lib/
    api.js            fetch wrapper matching the backend's REST API
    utils.js          cn(), isValidUrl(), formatDate()
  App.jsx             Routes
  main.jsx            Entry point
  index.css
```

## Notes
- **Dark mode**: class-based (`darkMode: "class"` in `tailwind.config.js`), toggled via `useTheme` and persisted to `localStorage`.
- **Design tokens**: see `tailwind.config.js` — `brand.indigo` / `brand.violet` / `brand.blue` drive the gradient theme; `bg-brand-gradient` and `bg-brand-gradient-soft` are the two gradient utilities used throughout.
- **shadcn/ui**: rather than pulling in the CLI-generated shadcn components (which assume a specific project scaffold), `components/ui/` hand-rolls the same API surface (`<Button variant="..." size="...">`, `<Card>`, etc.) using the same Tailwind + Radix-style conventions, so it's easy to swap in real shadcn components later if you run `npx shadcn init`.
- **Dashboard** currently seeds with demo data and calls `GET /url` in the background — once you're logged in against the real backend, it'll replace the demo rows with your actual links.
- QR codes render client-side via `qrcode.react` — nothing is sent to a third-party service.
