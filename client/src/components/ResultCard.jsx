import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, QrCode, ExternalLink, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Card, CardContent } from "./ui/Card";
import Button from "./ui/Button";

export default function ResultCard({ result, onDismiss }) {
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);

  if (!result) return null;

  function handleCopy() {
    navigator.clipboard.writeText(result.shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-xl"
      >
        <Card className="relative mt-4 bg-brand-gradient-soft">
          <button
            onClick={onDismiss}
            aria-label="Dismiss"
            className="absolute right-3 top-3 rounded-lg p-1.5 text-muted-light dark:text-muted-dark hover:bg-black/[0.05] dark:hover:bg-white/[0.08]"
          >
            <X className="h-4 w-4" />
          </button>

          <CardContent className="pt-6">
            <p className="truncate text-sm text-muted-light dark:text-muted-dark">
              {result.originalUrl}
            </p>
            <div className="mt-1 flex items-center gap-2">
              <span className="font-mono text-lg font-semibold text-brand-indigo dark:text-indigo-300">
                {result.shortUrl}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" onClick={handleCopy}>
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-success" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" /> Copy
                  </>
                )}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowQr((s) => !s)}
              >
                <QrCode className="h-4 w-4" /> QR Code
              </Button>
              <Button
                as="a"
                href={result.shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
              >
                <ExternalLink className="h-4 w-4" /> Visit
              </Button>
            </div>

            <AnimatePresence>
              {showQr && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 inline-block rounded-xl bg-white p-3">
                    <QRCodeSVG value={result.shortUrl} size={128} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}
