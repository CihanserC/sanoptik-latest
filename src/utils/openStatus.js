import { useEffect, useState } from 'react';
import { SITE } from '../data/site';

const DAY_INDEX = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const DAY_TR = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const DAY_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

/** Current weekday and minutes-since-midnight in the shop's timezone. */
const shopNow = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: SITE.timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type)?.value;
  return {
    day: DAY_INDEX[get('weekday')],
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  };
};

const isOpenDay = (day) => SITE.openDays.includes(day);

/**
 * Returns { open, label } for the shop's opening hours, e.g.
 * { open: true, label: 'Açık · 19:30\'a kadar' } or
 * { open: false, label: 'Kapalı · Pazartesi 09:00\'da açılır' }.
 */
export const getOpenStatus = (isEn, date = new Date()) => {
  const { day, minutes } = shopNow(date);
  const openAt = toMinutes(SITE.opensAt);
  const closeAt = toMinutes(SITE.closesAt);

  if (isOpenDay(day) && minutes >= openAt && minutes < closeAt) {
    return {
      open: true,
      label: isEn ? `Open now · until ${SITE.closesAt}` : `Şu an açık · ${SITE.closesAt}'a kadar`,
    };
  }

  if (isOpenDay(day) && minutes < openAt) {
    return {
      open: false,
      label: isEn ? `Closed · opens today at ${SITE.opensAt}` : `Kapalı · bugün ${SITE.opensAt}'da açılır`,
    };
  }

  let next = (day + 1) % 7;
  while (!isOpenDay(next)) next = (next + 1) % 7;
  const tomorrow = next === (day + 1) % 7;
  const dayName = isEn
    ? tomorrow ? 'tomorrow' : DAY_EN[next]
    : tomorrow ? 'yarın' : DAY_TR[next];

  return {
    open: false,
    label: isEn ? `Closed · opens ${dayName} at ${SITE.opensAt}` : `Kapalı · ${dayName} ${SITE.opensAt}'da açılır`,
  };
};

/** Re-evaluates every minute so a page left open stays accurate. */
export const useOpenStatus = (isEn) => {
  const [status, setStatus] = useState(() => getOpenStatus(isEn));
  useEffect(() => {
    setStatus(getOpenStatus(isEn));
    const id = setInterval(() => setStatus(getOpenStatus(isEn)), 60 * 1000);
    return () => clearInterval(id);
  }, [isEn]);
  return status;
};
