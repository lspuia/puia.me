"use client";

import { useSyncExternalStore } from "react";

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// "YYYY-MM|Mon YYYY": a string, so React sees a stable snapshot between renders
function monthKey(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${date.getFullYear()}-${month}|${months[date.getMonth()]} ${date.getFullYear()}`;
}

// Prerendered HTML carries the build month; the browser swaps in the
// visitor's own month as soon as it hydrates, without a hydration mismatch
const buildMonth = monthKey(new Date());

const subscribe = () => () => {};

export function CurrentDate({ className }: { className: string }) {
  const key = useSyncExternalStore(
    subscribe,
    () => monthKey(new Date()),
    () => buildMonth,
  );
  const [dateTime, label] = key.split("|");

  return (
    <time className={className} dateTime={dateTime}>
      {label}
    </time>
  );
}
