export const SCHEDULE_DATES: string[] = [
  "2026-12-01",
  "2026-12-02",
  "2026-12-03",
  "2026-12-04",
  "2026-12-05",
  "2026-12-06",
  "2026-12-07",
  "2026-12-08",
  "2026-12-09",
  "2026-12-10",
  "2026-12-11",
];

export const FIRST_DATE = SCHEDULE_DATES[0];
export const LAST_DATE = SCHEDULE_DATES[SCHEDULE_DATES.length - 1];

export const EXAM_DATES = new Set([
  "2026-12-03",
  "2026-12-07",
  "2026-12-08",
  "2026-12-09",
  "2026-12-11",
]);

function parts(iso: string): [number, number, number] {
  const [year, month, day] = iso.split("-").map(Number);
  return [year, month - 1, day];
}

export function localISODate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function shiftDate(iso: string, days: number): string {
  const [year, month, day] = parts(iso);
  return localISODate(new Date(year, month, day + days));
}

export function formatLongDate(iso: string): string {
  const [year, month, day] = parts(iso);
  return new Date(year, month, day).toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatShortDate(iso: string): string {
  const [year, month, day] = parts(iso);
  return new Date(year, month, day).toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}
