import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link2, MousePointerClick, Plus, UserCircle2 } from "lucide-react";
import SearchFilter from "../components/SearchFilter";
import URLTable from "../components/URLTable";
import ShortenForm from "../components/ShortenForm";
import { Card, CardContent } from "../components/ui/Card";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";

// Guest-created links only ever live here — sessionStorage is scoped to a
// single browser tab and is gone as soon as the tab closes, so it can never
// be confused with, or leak into, an authenticated user's saved links.
const GUEST_STORAGE_KEY = "quicklink_guest_urls";

function readGuestUrls() {
  try {
    const raw = sessionStorage.getItem(GUEST_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeGuestUrls(urls) {
  try {
    sessionStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(urls));
  } catch {
    // Best-effort only (e.g. private browsing may block storage) — guest
    // links simply won't survive a refresh in that case.
  }
}

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth();
  const [urls, setUrls] = useState(() => (isAuthenticated ? [] : readGuestUrls()));
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [loading, setLoading] = useState(isAuthenticated);

  // Identifies which fetch is "current" so a slow response for a previous
  // user (or from before login/logout) can never overwrite what's on screen
  // for whoever is logged in now.
  const requestIdRef = useRef(0);

  useEffect(() => {
    if (!isAuthenticated) {
      // Logged out: immediately drop any previous account's links from
      // state and show only this browser session's guest links instead.
      requestIdRef.current += 1;
      setUrls(readGuestUrls());
      setLoading(false);
      return;
    }

    // Logged in (or just switched accounts): clear whatever was on screen
    // before fetching so a different user's links never flash on screen,
    // then load only this user's own links from the backend.
    const requestId = ++requestIdRef.current;
    setUrls([]);
    setLoading(true);

    api
      .listUrls()
      .then((data) => {
        if (requestIdRef.current !== requestId) return; // superseded, ignore
        setUrls(
          (data?.urls || []).map((u) => ({
            shortId: u.shortId,
            shortUrl: `${import.meta.env.VITE_API_URL || "http://localhost:8002"}/url/${u.shortId}`,
            redirectURL: u.redirectURL,
            clicks: u.visitHistory?.length || 0,
            createdAt: u.createdAt,
          }))
        );
      })
      .catch(() => {
        if (requestIdRef.current === requestId) setUrls([]);
      })
      .finally(() => {
        if (requestIdRef.current === requestId) setLoading(false);
      });
    // Re-run whenever the logged-in user changes (login, logout, or a
    // different account logging in), not just on first mount.
  }, [isAuthenticated, user?.id]);

  const filtered = useMemo(() => {
    let result = urls.filter(
      (u) =>
        u.redirectURL.toLowerCase().includes(query.toLowerCase()) ||
        u.shortId.toLowerCase().includes(query.toLowerCase())
    );
    if (sortBy === "most-clicked") result = [...result].sort((a, b) => b.clicks - a.clicks);
    if (sortBy === "newest") result = [...result].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (sortBy === "oldest") result = [...result].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    return result;
  }, [urls, query, sortBy]);

  async function handleDelete(shortId) {
    setUrls((prev) => {
      const next = prev.filter((u) => u.shortId !== shortId);
      if (!isAuthenticated) writeGuestUrls(next);
      return next;
    });
    if (isAuthenticated) {
      api.deleteUrl(shortId).catch(() => {});
    }
  }

  function handleShortened(result) {
    setUrls((prev) => {
      const next = [
        {
          shortId: result.id,
          shortUrl: result.shortUrl,
          redirectURL: result.originalUrl,
          clicks: 0,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ];
      // Guests never get a backend-owned record, so persist their session
      // list locally; logged-in users' links are already saved server-side.
      if (!isAuthenticated) writeGuestUrls(next);
      return next;
    });
  }

  const totalClicks = urls.reduce((sum, u) => sum + u.clicks, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight">
            Dashboard
          </h1>
          <p className="mt-1 text-muted-light dark:text-muted-dark">
            Manage your links and track how they perform.
          </p>
        </div>
      </div>

      {!isAuthenticated && (
        <div className="mt-6 flex items-start gap-3 rounded-xl2 border border-dashed border-border-light dark:border-border-dark bg-black/[0.02] dark:bg-white/[0.03] p-4 text-sm text-muted-light dark:text-muted-dark">
          <UserCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            You&apos;re browsing as a guest — links you shorten here only stay
            in this browser tab and will be lost when it closes.{" "}
            <a href="/login" className="font-medium text-brand-indigo">
              Log in
            </a>{" "}
            to save your links permanently.
          </p>
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient-soft text-brand-indigo">
              <Link2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-light dark:text-muted-dark">
                Total links
              </p>
              <p className="font-display text-2xl font-semibold">
                {urls.length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient-soft text-brand-violet">
              <MousePointerClick className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-light dark:text-muted-dark">
                Total clicks
              </p>
              <p className="font-display text-2xl font-semibold">
                {totalClicks.toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-10">
        <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold">
          <Plus className="h-4 w-4 text-brand-indigo" /> Create a new link
        </h2>
        <ShortenForm onShortened={handleShortened} />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="mt-10"
      >
        <div className="mb-4">
          <SearchFilter
            query={query}
            onQueryChange={setQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </div>
        {loading ? (
          <div className="flex items-center justify-center rounded-xl2 border border-dashed border-border-light dark:border-border-dark py-16 text-sm text-muted-light dark:text-muted-dark">
            Loading your links…
          </div>
        ) : (
          <URLTable urls={filtered} onDelete={handleDelete} />
        )}
      </motion.div>
    </div>
  );
}
