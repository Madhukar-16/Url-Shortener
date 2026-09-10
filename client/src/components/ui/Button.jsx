import { cn } from "../../lib/utils";

const variants = {
  primary:
    "bg-brand-gradient text-white shadow-card hover:brightness-110 active:brightness-95",
  secondary:
    "bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-ink-light dark:text-ink-dark hover:border-brand-indigo/50",
  ghost:
    "bg-transparent text-ink-light dark:text-ink-dark hover:bg-black/[0.04] dark:hover:bg-white/[0.06]",
  outline:
    "bg-transparent border border-border-light dark:border-border-dark text-ink-light dark:text-ink-dark hover:bg-black/[0.03] dark:hover:bg-white/[0.05]",
  danger: "bg-danger text-white hover:brightness-110",
};

const sizes = {
  sm: "h-9 px-3 text-sm rounded-lg",
  md: "h-11 px-5 text-sm rounded-xl",
  lg: "h-13 px-7 text-base rounded-xl",
  icon: "h-10 w-10 rounded-lg",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  className,
  children,
  disabled,
  ...props
}) {
  return (
    <Component
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap",
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </Component>
  );
}
