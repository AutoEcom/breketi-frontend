import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        aria-hidden
        className="bg-primary shadow-primary/25 grid h-10 w-10 shrink-0 place-items-center rounded-2xl text-white shadow-lg"
      >
        <span className="font-serif text-[1.35rem] leading-none tracking-tight">B</span>
      </span>
      <span className="text-text-primary font-serif text-xl tracking-tight">{site.name}</span>
    </span>
  );
}
