export default function Logo({ className = "" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient font-mono text-sm font-bold text-white shadow-card">
        /
      </div>
      <span className="font-display text-lg font-semibold tracking-tight">
        Quick<span className="text-gradient">Link</span>
      </span>
    </div>
  );
}
