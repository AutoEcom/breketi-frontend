import { cn } from "@/lib/cn";

type PhotoSlotProps = {
  label?: string;
  className?: string;
};

export function PhotoSlot({ label = "Снимка", className }: PhotoSlotProps) {
  return (
    <div
      className={cn(
        "bg-soft text-text-primary relative flex min-h-72 items-end overflow-hidden rounded-3xl border border-white/70 p-6 dark:border-white/10",
        className,
      )}
    >
      <div className="border-primary/20 absolute inset-5 rounded-2xl border border-dashed" aria-hidden />
      <p className="relative font-serif text-3xl tracking-tight">{label}</p>
    </div>
  );
}
