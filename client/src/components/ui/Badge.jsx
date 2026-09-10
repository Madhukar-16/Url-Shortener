import { cn } from "../../lib/utils";

const variants = {
  default:
    "bg-brand-indigo/10 text-brand-indigo dark:bg-brand-indigo/20 dark:text-indigo-300",
  success: "bg-success/10 text-success",
  muted:
    "bg-black/[0.04] text-muted-light dark:bg-white/[0.06] dark:text-muted-dark",
};

export default function Badge({ variant = "default", className, children }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
