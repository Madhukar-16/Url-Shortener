import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, QrCode, ShieldCheck } from "lucide-react";
import Hero from "../components/Hero";
import ResultCard from "../components/ResultCard";
import { Card, CardContent } from "../components/ui/Card";

const features = [
  {
    icon: BarChart3,
    title: "Real-time analytics",
    desc: "Track every click with timestamped visit history, no setup required.",
  },
  {
    icon: QrCode,
    title: "Instant QR codes",
    desc: "Every short link comes with a scannable QR code, generated on the fly.",
  },
  {
    icon: ShieldCheck,
    title: "Safe redirects",
    desc: "Every URL is validated before it goes live — no open redirects.",
  },
];

export default function Home() {
  const [result, setResult] = useState(null);

  return (
    <>
      <Hero onShortened={setResult} />

      {result && (
        <div className="mx-auto -mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <ResultCard result={result} onDismiss={() => setResult(null)} />
        </div>
      )}

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Card className="h-full">
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient-soft text-brand-indigo">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-light dark:text-muted-dark">
                    {f.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
