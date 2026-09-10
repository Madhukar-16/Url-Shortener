import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden bg-grid px-4 py-16">
      <div className="absolute inset-x-0 top-0 -z-10 h-[420px] bg-gradient-to-b from-brand-indigo/[0.07] to-transparent dark:from-brand-indigo/[0.12]" />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md rounded-xl2 border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-8 shadow-card"
      >
        <Link to="/" className="mb-6 flex justify-center">
          <Logo />
        </Link>
        <h1 className="text-center font-display text-2xl font-semibold">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2 text-center text-sm text-muted-light dark:text-muted-dark">
            {subtitle}
          </p>
        )}
        <div className="mt-6">{children}</div>
        {footer && <div className="mt-6 text-center text-sm">{footer}</div>}
      </motion.div>
    </div>
  );
}
