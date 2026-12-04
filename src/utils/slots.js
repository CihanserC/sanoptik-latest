import { SITE } from '../data/site';

// Appointment slots: every 30 minutes from opening until the last slot at 19:00.
const FIRST_SLOT = 9 * 60;
const LAST_SLOT = 19 * 60;
const STEP = 30;

const pad = (n) => String(n).padStart(2, '0');

/** Current time in the shop's timezone, as a local Date with the same wall-clock reading. */
export const shopNow = () => new Date(new Date().toLocaleString('en-US', { timeZone: SITE.timeZone }));

export const toISODate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const fromISODate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const ALL_SLOTS = Array.from(
  { length: (LAST_SLOT - FIRST_SLOT) / STEP + 1 },
  (_, i) => {
    const m = FIRST_SLOT + i * STEP;
    return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  }
);

const minutesOf = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

/** Slots for a day, each flagged when it has already passed today. */
export const slotsFor = (iso, now = shopNow()) => {
  const isToday = iso === toISODate(now);
  const nowMin = now.getHours() * 60 + now.getMinutes();
  return ALL_SLOTS.map((time) => ({ time, past: isToday && minutesOf(time) <= nowMin }));
};

/** The next `count` days the shop is open that still have a free slot. */
export const nextOpenDays = (count = 6, now = shopNow()) => {
  const days = [];
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  while (days.length < count) {
    const iso = toISODate(d);
    if (SITE.openDays.includes(d.getDay()) && slotsFor(iso, now).some((s) => !s.past)) {
      days.push(iso);
    }
    d.setDate(d.getDate() + 1);
  }
  return days;
};

export const firstFreeSlot = (iso, now = shopNow()) => {
  const free = slotsFor(iso, now).find((s) => !s.past);
  return free ? free.time : null;
};

export const dayParts = (iso, isEn) => {
  const date = fromISODate(iso);
  const locale = isEn ? 'en-GB' : 'tr-TR';
  return {
    weekday: new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(date),
    day: new Intl.DateTimeFormat(locale, { day: 'numeric' }).format(date),
    month: new Intl.DateTimeFormat(locale, { month: 'short' }).format(date),
    long: new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' }).format(date),
  };
};

export const isClosedDay = (iso) => !SITE.openDays.includes(fromISODate(iso).getDay());
