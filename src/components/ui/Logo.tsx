import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span className="bg-primary shadow-primary/25 grid h-10 w-10 place-items-center rounded-2xl text-white shadow-lg">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
          <path
            d="M3.2 11.2c2.1 3.3 11.5 3.3 13.6 0"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M6.4 8.15h.01M10 7.35h.01M13.6 8.15h.01"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="text-text-primary font-serif text-xl tracking-tight">{site.name}</span>
    </span>
  );
}
