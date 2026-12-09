import { BUSINESS } from "./business";

export type DaySchedule = {
  /** 0 = Sunday … 6 = Saturday */
  index: number;
  day: string;
  short: string;
  /** minutes from midnight, local Phoenix time */
  open: number | null;
  close: number | null;
};

const MON_FRI = { open: 10 * 60, close: 18 * 60 };
const SAT = { open: 10 * 60, close: 15 * 60 };

export const SCHEDULE: DaySchedule[] = [
  { index: 0, day: "Sunday", short: "Sun", open: null, close: null },
  { index: 1, day: "Monday", short: "Mon", ...MON_FRI },
  { index: 2, day: "Tuesday", short: "Tue", ...MON_FRI },
  { index: 3, day: "Wednesday", short: "Wed", ...MON_FRI },
  { index: 4, day: "Thursday", short: "Thu", ...MON_FRI },
  { index: 5, day: "Friday", short: "Fri", ...MON_FRI },
  { index: 6, day: "Saturday", short: "Sat", ...SAT },
];

export function formatMinutes(mins: number): string {
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function formatRange(d: DaySchedule): string {
  if (d.open === null || d.close === null) return "Closed";
  return `${formatMinutes(d.open)} – ${formatMinutes(d.close)}`;
}

const DAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/** Current weekday + minutes-from-midnight in America/Phoenix (no DST). */
export function phoenixNow(now: Date = new Date()): {
  dayIndex: number;
  minutes: number;
} {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: BUSINESS.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const dayIndex = DAY_INDEX[get("weekday")] ?? 0;
  const hour = Number(get("hour")) % 24;
  const minute = Number(get("minute"));

  return { dayIndex, minutes: hour * 60 + minute };
}

export type StoreStatus = {
  isOpen: boolean;
  /** Short label, e.g. "Open now" / "Closed now" */
  label: string;
  /** Detail, e.g. "Closes 6:00 PM" / "Opens Mon 10:00 AM" */
  detail: string;
  today: DaySchedule;
  dayIndex: number;
};

export function getStoreStatus(now: Date = new Date()): StoreStatus {
  const { dayIndex, minutes } = phoenixNow(now);
  const today = SCHEDULE[dayIndex];

  const openNow =
    today.open !== null &&
    today.close !== null &&
    minutes >= today.open &&
    minutes < today.close;

  if (openNow && today.close !== null) {
    return {
      isOpen: true,
      label: "Open now",
      detail: `Closes ${formatMinutes(today.close)}`,
      today,
      dayIndex,
    };
  }

  // Opening later today?
  if (today.open !== null && minutes < today.open) {
    return {
      isOpen: false,
      label: "Closed now",
      detail: `Opens today ${formatMinutes(today.open)}`,
      today,
      dayIndex,
    };
  }

  // Next open day
  for (let step = 1; step <= 7; step += 1) {
    const next = SCHEDULE[(dayIndex + step) % 7];
    if (next.open !== null) {
      return {
        isOpen: false,
        label: "Closed now",
        detail: `Opens ${next.short} ${formatMinutes(next.open)}`,
        today,
        dayIndex,
      };
    }
  }

  return {
    isOpen: false,
    label: "Closed now",
    detail: "See hours",
    today,
    dayIndex,
  };
}

/** Compact weekly summary used in the footer and schema. */
export const HOURS_SUMMARY = [
  { label: "Mon – Fri", value: "10:00 AM – 6:00 PM" },
  { label: "Saturday", value: "10:00 AM – 3:00 PM" },
  { label: "Sunday", value: "Closed" },
] as const;

export const VISIT_WINDOWS = [
  {
    id: "weekday",
    label: "Weekday visit",
    value: "Mon – Fri, 10:00 AM – 6:00 PM",
    note: "Full counter hours",
  },
  {
    id: "saturday",
    label: "Saturday visit",
    value: "Saturday, 10:00 AM – 3:00 PM",
    note: "Shorter window — call ahead",
  },
] as const;
