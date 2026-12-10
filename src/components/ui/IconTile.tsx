import Calendar from "lucide-react/icons/calendar";
import Check from "lucide-react/icons/check";
import Clock from "lucide-react/icons/clock";
import CircleHelp from "lucide-react/icons/circle-help";
import Eye from "lucide-react/icons/eye";
import GraduationCap from "lucide-react/icons/graduation-cap";
import MapPin from "lucide-react/icons/map-pin";
import Percent from "lucide-react/icons/percent";
import Phone from "lucide-react/icons/phone";
import QrCode from "lucide-react/icons/qr-code";
import ScanLine from "lucide-react/icons/scan-line";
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
  | "help"
  | "graduation"
  | "map"
  | "percent"
  | "phone"
  | "qr"
  | "scan"
  | "shield"
  | "smile"
  | "sparkles"
  | "wallet";

const icons: Record<IconName, LucideIcon> = {
  calendar: Calendar,
  check: Check,
  clock: Clock,
  eye: Eye,
  help: CircleHelp,
  graduation: GraduationCap,
  map: MapPin,
  percent: Percent,
  phone: Phone,
  qr: QrCode,
  scan: ScanLine,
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
