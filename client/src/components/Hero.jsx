import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import HeroTerminal from "./HeroTerminal";
import ShortenForm from "./ShortenForm";

export default function Hero({ onShortened }) {
  return (
    <section className="relative overflow-hidden bg-grid">
      <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-b from-brand-indigo/[0.07] to-transparent dark:from-brand-indigo/[0.12]" />
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-3 py-1.5 text-xs font-medium text-muted-light dark:text-muted-dark"
            >
              <Sparkles className="h-3.5 w-3.5 text-brand-violet" />
              Now with real-time click analytics
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Shorten Your Links{" "}
              <span className="text-gradient">Instantly</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 max-w-xl text-lg text-muted-light dark:text-muted-dark"
            >
              Transform long URLs into short, shareable links with analytics
              and QR code support.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-8"
            >
              <ShortenForm onShortened={onShortened} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 flex items-center gap-6 text-sm text-muted-light dark:text-muted-dark"
            >
              <span>No credit card required</span>
              <span className="h-1 w-1 rounded-full bg-current opacity-40" />
              <span>Free plan forever</span>
            </motion.div>
          </div>

          <div className="hidden lg:block">
            <HeroTerminal />
          </div>
        </div>
      </div>
    </section>
  );
}
