import { useEffect, useState } from "react";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

function toTimestamp(value) {
  const timestamp = value ? new Date(value).getTime() : Number.NaN;
  return Number.isNaN(timestamp) ? null : timestamp;
}

function getRemaining(target) {
  const diff = Math.max(target - Date.now(), 0);
  return {
    days: Math.floor(diff / DAY),
    hours: Math.floor((diff % DAY) / HOUR),
    minutes: Math.floor((diff % HOUR) / MINUTE),
    seconds: Math.floor((diff % MINUTE) / SECOND),
    isComplete: diff === 0,
  };
}

export function useCountdown(dateTime) {
  const target = toTimestamp(dateTime);
  const [remaining, setRemaining] = useState(() => (target === null ? null : getRemaining(target)));

  useEffect(() => {
    if (target === null) return;
    const timer = setInterval(() => {
      const next = getRemaining(target);
      setRemaining(next);
      if (next.isComplete) clearInterval(timer);
    }, SECOND);
    return () => clearInterval(timer);
  }, [target]);

  return remaining;
}
