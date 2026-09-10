import { forwardRef } from "react";
import { cn } from "../../lib/utils";

const Input = forwardRef(function Input(
  { className, error, ...props },
  ref
) {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full h-12 px-4 rounded-xl bg-surface-light dark:bg-surface-dark border text-ink-light dark:text-ink-dark placeholder:text-muted-light dark:placeholder:text-muted-dark transition-colors duration-200",
        "focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/20",
        error
          ? "border-danger"
          : "border-border-light dark:border-border-dark",
        className
      )}
      {...props}
    />
  );
});

export default Input;
