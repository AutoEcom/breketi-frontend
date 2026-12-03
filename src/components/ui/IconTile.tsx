import Calendar from "lucide-react/icons/calendar";
import Check from "lucide-react/icons/check";
import Clock from "lucide-react/icons/clock";
import Eye from "lucide-react/icons/eye";
import MapPin from "lucide-react/icons/map-pin";
import Phone from "lucide-react/icons/phone";
import Shield from "lucide-react/icons/shield";
import Smile from "lucide-react/icons/smile";
import Sparkles from "lucide-react/icons/sparkles";
import Wallet from "lucide-react/icons/wallet";
import { cn } from "@/lib/cn";

type LucideIcon = typeof Clock;

export type IconName =
  | "calendar"
  | "check"
  | "clock"
  | "eye"
  | "map"
  | "phone"
  | "shield"
  | "smile"
  | "sparkles"
  | "wallet";

const icons: Record<IconName, LucideIcon> = {
  calendar: Calendar,
  check: Check,
  clock: Clock,
  eye: Eye,
  map: MapPin,
  phone: Phone,
  shield: Shield,
  smile: Smile,
  sparkles: Sparkles,
  wallet: Wallet,
};

type IconTileProps = {
  name: IconName;
  tone?: "primary" | "accent";
  className?: string;
};

export function IconTile({ name, tone = "primary", className }: IconTileProps) {
  const Icon = icons[name];

  return (
    <span
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-2xl",
        tone === "primary" ? "bg-primary/10 text-primary" : "bg-accent/15 text-accent",
        className,
      )}
    >
      <Icon size={20} strokeWidth={1.6} aria-hidden />
    </span>
  );
}
