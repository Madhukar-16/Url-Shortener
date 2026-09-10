import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link2 } from "lucide-react";

const DEMO_URL = "https://example.com/campaigns/summer-launch/2026?ref=newsletter";
const DEMO_SHORT = "qck.ly/aZ3xK9";

// Signature element: a terminal-style card that "types" a real shortening
// command, echoing the product's own action back in the developer-native
// vernacular of a CLI rather than a generic hero illustration.
export default function HeroTerminal() {
  const [typed, setTyped] = useState("");
  const [showResult, setShowResult] = useState(false);
  const command = `quicklink shorten "${DEMO_URL}"`;

  useEffect(() => {
    let i = 0;
    setTyped("");
    setShowResult(false);
    const typing = setInterval(() => {
      i += 1;
      setTyped(command.slice(0, i));
      if (i >= command.length) {
        clearInterval(typing);
        setTimeout(() => setShowResult(true), 450);
      }
    }, 28);
    return () => clearInterval(typing);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative">
      <div className="absolute -inset-8 -z-10 rounded-[2rem] bg-brand-gradient-soft blur-2xl" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="animate-floatSlow overflow-hidden rounded-2xl border border-border-light dark:border-border-dark bg-[#14141F] shadow-glow"
      >
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#F43F5E]/70" />
          <span className="h-3 w-3 rounded-full bg-[#F59E0B]/70" />
          <span className="h-3 w-3 rounded-full bg-[#10B981]/70" />
          <span className="ml-3 font-mono text-xs text-white/40">
            quicklink — terminal
          </span>
        </div>
        <div className="min-h-[220px] p-6 font-mono text-sm leading-relaxed">
          <div className="flex flex-wrap items-start gap-2 text-white/90">
            <span className="text-brand-violet">$</span>
            <span className="break-all">
              {typed}
              <span className="inline-block w-[7px] translate-y-[2px] animate-blink bg-white/80 align-middle h-[15px] ml-0.5" />
            </span>
          </div>

          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-4 space-y-2"
            >
              <p className="text-white/40">✓ resolved destination, generated code</p>
              <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2.5 text-brand-blue">
                <Link2 className="h-4 w-4 shrink-0" />
                <span className="break-all">{DEMO_SHORT}</span>
              </div>
              <p className="text-white/40">→ QR generated · analytics tracking on</p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
