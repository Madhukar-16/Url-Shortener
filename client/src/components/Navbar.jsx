import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, LogOut } from "lucide-react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import Button from "./ui/Button";
import { cn } from "../lib/utils";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/pricing", label: "Pricing" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setOpen(false);
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border-light/70 dark:border-border-dark/70 bg-canvas-light/80 dark:bg-canvas-dark/80 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <NavLink to="/" onClick={() => setOpen(false)}>
          <Logo />
        </NavLink>

        {/* Desktop links */}
        <div className="hidden md:flex md:items-center md:gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  "rounded-lg px-3 py-2 text-sm font-medium text-muted-light dark:text-muted-dark transition-colors hover:text-ink-light dark:hover:text-ink-dark",
                  isActive && "text-ink-light dark:text-ink-dark"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:flex md:items-center md:gap-3">
          <ThemeToggle />
          {isAuthenticated ? (
            <>
              {user?.name && (
                <span className="max-w-[10rem] truncate text-sm text-muted-light dark:text-muted-dark">
                  {user.name}
                </span>
              )}
              <Button variant="ghost" size="md" onClick={handleLogout}>
                <LogOut className="h-4 w-4" /> Log out
              </Button>
            </>
          ) : (
            <>
              <Button as={NavLink} to="/login" variant="ghost" size="md">
                Log in
              </Button>
              <Button as={NavLink} to="/signup" variant="primary" size="md">
                Sign up free
              </Button>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden border-b border-border-light dark:border-border-dark md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 pb-4 pt-2">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-light dark:text-ink-dark hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-2 flex gap-2 border-t border-border-light dark:border-border-dark pt-3">
                {isAuthenticated ? (
                  <Button variant="outline" className="flex-1" onClick={handleLogout}>
                    <LogOut className="h-4 w-4" /> Log out
                  </Button>
                ) : (
                  <>
                    <Button
                      as={NavLink}
                      to="/login"
                      variant="outline"
                      className="flex-1"
                      onClick={() => setOpen(false)}
                    >
                      Log in
                    </Button>
                    <Button
                      as={NavLink}
                      to="/signup"
                      variant="primary"
                      className="flex-1"
                      onClick={() => setOpen(false)}
                    >
                      Sign up
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
