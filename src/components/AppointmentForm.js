import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { services } from '../data/services';
import { buildAppointmentMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { SITE } from '../data/site';

const OPEN_HOUR = 9;
const CLOSE_HOUR = 19;
const MINUTE_INTERVALS = ['00', '30'];

const HOURS = Array.from({ length: CLOSE_HOUR - OPEN_HOUR + 1 }, (_, i) =>
  String(OPEN_HOUR + i).padStart(2, '0')
);

const getMinutesForHour = (hour) => (hour === '19' ? ['00'] : MINUTE_INTERVALS);

const toISODate = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const getTodayDate = () => toISODate(new Date());

/** Today if a slot is still left, otherwise the next day the shop is open. */
const getFirstBookableDate = () => {
  const d = new Date();
  const lastSlotPassed = d.getHours() * 60 + d.getMinutes() >= CLOSE_HOUR * 60;
  if (!SITE.openDays.includes(d.getDay()) || lastSlotPassed) {
    do {
      d.setDate(d.getDate() + 1);
    } while (!SITE.openDays.includes(d.getDay()));
  }
  return toISODate(d);
};

const isClosedDay = (isoDate) => {
  if (!isoDate) return false;
  const [y, m, d] = isoDate.split('-').map(Number);
  return !SITE.openDays.includes(new Date(y, m - 1, d).getDay());
};

const isPastSlot = (isoDate, time) => {
  if (isoDate !== getTodayDate()) return false;
  const [h, min] = time.split(':').map(Number);
  const now = new Date();
  return h * 60 + min <= now.getHours() * 60 + now.getMinutes();
};

const ChevronLeft = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
);

const ChevronRight = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

const TimeStepper = ({ value, onStep, decreaseLabel, increaseLabel }) => (
  <div className="flex items-center h-11 border border-gray-300 rounded-lg bg-white overflow-hidden">
    <button
      type="button"
      onClick={() => onStep(-1)}
      aria-label={decreaseLabel}
      className="h-full w-11 flex items-center justify-center text-gray-600 hover:text-emerald-800 hover:bg-emerald-50 transition-colors"
    >
      <ChevronLeft />
    </button>
    <span
      aria-live="polite"
      className="w-9 text-center text-base font-semibold text-emerald-800 tabular-nums select-none"
    >
      {value}
    </span>
    <button
      type="button"
      onClick={() => onStep(1)}
      aria-label={increaseLabel}
      className="h-full w-11 flex items-center justify-center text-gray-600 hover:text-emerald-800 hover:bg-emerald-50 transition-colors"
    >
      <ChevronRight />
    </button>
  </div>
);

const AppointmentForm = () => {
  const { t, isEn } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: getFirstBookableDate(),
    time: '09:00',
    service: '',
    note: '',
  });

  const [sent, setSent] = useState(null); // null | { url, opened }

  const handleChange = (e) => {
    setSent(null);
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const defaultHour = String(OPEN_HOUR).padStart(2, '0');
  const [selectedHour = defaultHour, selectedMinute = '00'] = form.time
    ? form.time.split(':')
    : [defaultHour, '00'];

  const availableMinutes = getMinutesForHour(selectedHour);
  const resolvedMinute = availableMinutes.includes(selectedMinute) ? selectedMinute : availableMinutes[0];

  const handleHourChange = (hour) => {
    const minutes = getMinutesForHour(hour);
    const minute = minutes.includes(resolvedMinute) ? resolvedMinute : minutes[0];
    setForm({ ...form, time: `${hour}:${minute}` });
  };

  const handleHourStep = (direction) => {
    const hourIdx = HOURS.indexOf(selectedHour);
    const nextHourIdx = hourIdx + direction;
    if (nextHourIdx < 0 || nextHourIdx >= HOURS.length) return;
    handleHourChange(HOURS[nextHourIdx]);
  };

  const handleMinuteStep = (direction) => {
    const hourIdx = HOURS.indexOf(selectedHour);
    const minutes = getMinutesForHour(selectedHour);
    const minIdx = minutes.indexOf(resolvedMinute);
    const nextMinIdx = minIdx + direction;

    if (nextMinIdx >= minutes.length) {
      if (hourIdx < HOURS.length - 1) {
        const nextHour = HOURS[hourIdx + 1];
        const nextMinutes = getMinutesForHour(nextHour);
        setForm({ ...form, time: `${nextHour}:${nextMinutes[0]}` });
      }
      return;
    }

    if (nextMinIdx < 0) {
      if (hourIdx > 0) {
        const prevHour = HOURS[hourIdx - 1];
        const prevMinutes = getMinutesForHour(prevHour);
        setForm({ ...form, time: `${prevHour}:${prevMinutes[prevMinutes.length - 1]}` });
      }
      return;
    }

    setForm({ ...form, time: `${selectedHour}:${minutes[nextMinIdx]}` });
  };

  const dateError = isClosedDay(form.date)
    ? t('appointment.closedDay')
    : isPastSlot(form.date, `${selectedHour}:${resolvedMinute}`)
    ? t('appointment.pastTime')
    : null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (dateError) return;
    const url = buildWhatsAppUrl(buildAppointmentMessage(form, isEn));
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    // With noopener most browsers return null even on success, so always show the link as a fallback.
    setSent({ url, opened: Boolean(win) });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-5 md:p-6 space-y-3.5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          {t('appointment.name')} *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          className="w-full min-h-[2.75rem] px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 outline-none"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
          {t('appointment.phone')} *
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          value={form.phone}
          onChange={handleChange}
          className="w-full min-h-[2.75rem] px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 outline-none"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:items-end">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
            {t('appointment.date')} *
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            min={getTodayDate()}
            value={form.date}
            onChange={handleChange}
            aria-invalid={Boolean(dateError)}
            aria-describedby="date-help"
            className={`w-full h-11 px-3 border rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 outline-none ${
              dateError ? 'border-red-600' : 'border-gray-300'
            }`}
          />
        </div>
        <div>
          <span className="block text-sm font-medium text-gray-700 mb-1">
            {t('appointment.time')} *
          </span>
          <input type="hidden" name="time" value={form.time} required />
          <div className="flex items-center gap-1.5 h-11">
            <TimeStepper
              value={selectedHour}
              onStep={handleHourStep}
              decreaseLabel={isEn ? 'Earlier hour' : 'Saati geri al'}
              increaseLabel={isEn ? 'Later hour' : 'Saati ileri al'}
            />
            <span className="text-gray-600 font-semibold text-base select-none">:</span>
            <TimeStepper
              value={resolvedMinute}
              onStep={handleMinuteStep}
              decreaseLabel={isEn ? '30 minutes earlier' : '30 dakika geri'}
              increaseLabel={isEn ? '30 minutes later' : '30 dakika ileri'}
            />
          </div>
        </div>
      </div>
      <p id="date-help" className={`text-sm ${dateError ? 'text-red-700 font-medium' : 'text-gray-600'}`} aria-live="polite">
        {dateError || t('appointment.hours')}
      </p>
      <div>
        <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">
          {t('appointment.service')} *
        </label>
        <select
          id="service"
          name="service"
          required
          value={form.service}
          onChange={handleChange}
          className="w-full min-h-[2.75rem] px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 outline-none bg-white"
        >
          <option value="">{isEn ? 'Select a service' : 'Hizmet seçin'}</option>
          {services.map((s) => (
            <option key={s.slug} value={isEn ? s.titleEn : s.title}>
              {isEn ? s.titleEn : s.title}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="note" className="block text-sm font-medium text-gray-700 mb-1">
          {t('appointment.note')}
        </label>
        <textarea
          id="note"
          name="note"
          rows={2}
          value={form.note}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 outline-none resize-none"
        />
      </div>
      <p className="text-sm text-gray-600">{t('appointment.hint')}</p>
      <button
        type="submit"
        disabled={Boolean(dateError)}
        className="w-full min-h-[3rem] bg-emerald-800 text-white rounded-lg font-semibold hover:bg-emerald-900 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2 disabled:bg-gray-300 disabled:text-gray-600 disabled:cursor-not-allowed"
      >
        {t('appointment.submit')}
      </button>
      {sent && (
        <div role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <p className="font-semibold">{t('appointment.success')}</p>
          <p className="mt-1">
            {t('appointment.notOpened')}{' '}
            <a href={sent.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
              {t('appointment.openWhatsapp')}
            </a>
          </p>
        </div>
      )}
    </form>
  );
};

export default AppointmentForm;
