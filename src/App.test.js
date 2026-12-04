import { ALL_SLOTS, nextOpenDays, slotsFor, firstFreeSlot, toISODate } from './utils/slots';

// Saturday 4 Jan 2025, 18:45 local time: two slots left today, Sunday closed.
const SAT_EVENING = new Date(2025, 0, 4, 18, 45);

test('slots run every 30 minutes from 09:00 to 19:00', () => {
  expect(ALL_SLOTS[0]).toBe('09:00');
  expect(ALL_SLOTS[ALL_SLOTS.length - 1]).toBe('19:00');
  expect(ALL_SLOTS).toHaveLength(21);
});

test('past slots today are flagged', () => {
  const today = toISODate(SAT_EVENING);
  const free = slotsFor(today, SAT_EVENING).filter((s) => !s.past).map((s) => s.time);
  expect(free).toEqual(['19:00']);
  expect(firstFreeSlot(today, SAT_EVENING)).toBe('19:00');
});

test('open days skip Sunday', () => {
  const days = nextOpenDays(3, SAT_EVENING);
  expect(days).toEqual(['2025-01-04', '2025-01-06', '2025-01-07']);
});
