import React, { useEffect, useMemo, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { dayParts, nextOpenDays, slotsFor, firstFreeSlot } from '../utils/slots';

/**
 * Day chips (next open days) and 30-minute time chips. Controlled: the parent
 * holds { date, time } and receives changes through onChange.
 */
const SlotPicker = ({ value, onChange, isEn, idPrefix = 'slot', dayCount = 6, tone = 'lining' }) => {
  const days = useMemo(() => nextOpenDays(dayCount), [dayCount]);
  const slots = useMemo(() => slotsFor(value.date), [value.date]);
  const timeRowRef = useRef(null);

  // When the day changes (or on first render), bring the chosen time into view,
  // but only if it is hidden. Clicking a visible time never moves the row.
  useEffect(() => {
    const row = timeRowRef.current;
    const active = row?.querySelector('[aria-pressed="true"]');
    if (!row || !active) return;
    const r = row.getBoundingClientRect();
    const a = active.getBoundingClientRect();
    const hidden = a.left < r.left || a.right > r.right - 28;
    if (hidden) {
      row.scrollTo({ left: Math.max(0, a.left - r.left + row.scrollLeft - 24) });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value.date]);

  const pickDay = (iso) => {
    const stillFree = slotsFor(iso).some((s) => s.time === value.time && !s.past);
    onChange({ date: iso, time: stillFree ? value.time : firstFreeSlot(iso) });
  };

  const labelClass = `stamp-sm text-[0.75rem] mb-2 block ${tone === 'insert' ? 'text-ink-soft' : 'text-ink-soft'}`;

  return (
    <div className="space-y-4">
      <div role="group" aria-labelledby={`${idPrefix}-day-label`}>
        <span id={`${idPrefix}-day-label`} className={labelClass}>
          {isEn ? 'Day' : 'Gün'}
        </span>
        <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
          {days.map((iso) => {
            const p = dayParts(iso, isEn);
            return (
              <button
                key={iso}
                type="button"
                className="chip px-1"
                aria-pressed={value.date === iso}
                aria-label={p.long}
                onClick={() => pickDay(iso)}
              >
                <span className="text-[0.75rem] font-bold uppercase tracking-wide">{p.weekday}</span>
                <span className="text-[1.0625rem] font-bold">{p.day}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div role="group" aria-labelledby={`${idPrefix}-time-label`}>
        <div className="flex items-end justify-between gap-3">
          <span id={`${idPrefix}-time-label`} className={labelClass}>
            {isEn ? 'Time' : 'Saat'} · <span className="normal-case tracking-normal font-sans font-normal">{dayParts(value.date, isEn).long}</span>
          </span>
          <span className="hidden sm:flex gap-1 mb-1.5">
            {[-1, 1].map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => timeRowRef.current?.scrollBy({ left: dir * 240, behavior: 'smooth' })}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-shell/30 text-shell hover:border-shell"
                aria-label={dir < 0 ? (isEn ? 'Earlier times' : 'Önceki saatler') : isEn ? 'Later times' : 'Sonraki saatler'}
              >
                {dir < 0 ? <ChevronLeft className="w-4 h-4" aria-hidden="true" /> : <ChevronRight className="w-4 h-4" aria-hidden="true" />}
              </button>
            ))}
          </span>
        </div>
        <div
          ref={timeRowRef}
          className="no-scrollbar flex gap-1.5 sm:gap-2 overflow-x-auto snap-x pb-1 -mx-1 px-1"
          style={{ maskImage: 'linear-gradient(90deg, #000 calc(100% - 28px), transparent)' }}
        >
          {slots.map((s) => (
            <button
              key={s.time}
              type="button"
              className="chip snap-start shrink-0 text-[1rem] font-bold"
              aria-pressed={value.time === s.time}
              disabled={s.past}
              onClick={() => onChange({ date: value.date, time: s.time })}
            >
              {s.time}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SlotPicker;
