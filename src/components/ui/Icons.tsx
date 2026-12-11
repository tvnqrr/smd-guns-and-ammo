import { Crosshair, Package, ShieldCheck, Store, Users } from "lucide-react";
import type { DepartmentIcon } from "@/lib/business";

export function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const DEPARTMENT_ICONS = {
  store: Store,
  package: Package,
  shield: ShieldCheck,
  crosshair: Crosshair,
  users: Users,
} as const;

export function DepartmentGlyph({
  icon,
  className = "h-5 w-5",
}: {
  icon: DepartmentIcon;
  className?: string;
}) {
  const Icon = DEPARTMENT_ICONS[icon];
  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />;
}
