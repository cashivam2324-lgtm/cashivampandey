import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Small credential badge showing the CA India / ICAI mark — shown in its
 * own official colors (not re-themed), the way a regulatory or membership
 * mark normally appears, alongside a short label.
 */
export function CaIndiaBadge({
  className,
  label = "ICAI Registered",
  dark = false,
}: {
  className?: string;
  label?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex w-fit items-center gap-2.5 rounded-md py-1.5 pr-3 pl-1.5",
        dark ? "bg-white/5" : "bg-secondary",
        className
      )}
    >
      <span className="flex h-7 w-9 items-center justify-center rounded bg-white">
        <Image
          src="/brand/ca-india.jpeg"
          alt="CA India / ICAI"
          width={1058}
          height={747}
          className="h-5 w-auto object-contain"
        />
      </span>
      <span
        className={cn(
          "font-mono text-[11px] tracking-wide uppercase",
          dark ? "text-ink-foreground/60" : "text-muted-foreground"
        )}
      >
        {label}
      </span>
    </div>
  );
}
