import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { services } from '../data/services';
import { buildAppointmentMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { nextOpenDays, firstFreeSlot, dayParts } from '../utils/slots';
import SlotPicker from './SlotPicker';
import { WhatsAppIcon } from './WhatsAppButton';

/** Full appointment request: name, phone, day and slot, service, note → prefilled WhatsApp. */
const AppointmentForm = ({ initialService = '' }) => {
  const { t, isEn } = useLanguage();
  const [slot, setSlot] = useState(() => {
    const date = nextOpenDays(1)[0];
    return { date, time: firstFreeSlot(date) };
  });
  const [form, setForm] = useState({ name: '', phone: '', service: initialService, note: '' });
  const [sentUrl, setSentUrl] = useState(null);

  const handleChange = (e) => {
    setSentUrl(null);
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!slot.time) return;
    const url = buildWhatsAppUrl(
      buildAppointmentMessage({ ...form, date: dayParts(slot.date, isEn).long, time: slot.time }, isEn)
    );
    window.open(url, '_blank', 'noopener,noreferrer');
    // With noopener most browsers return null even on success, so always show the link as a fallback.
    setSentUrl(url);
  };

  return (
    <form onSubmit={handleSubmit} className="insert p-5 sm:p-7 space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="appt-name" className="label">
            {t('appointment.name')}
          </label>
          <input id="appt-name" name="name" type="text" required autoComplete="name" value={form.name} onChange={handleChange} className="field" />
        </div>
        <div>
          <label htmlFor="appt-phone" className="label">
            {t('appointment.phone')}
          </label>
          <input id="appt-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" value={form.phone} onChange={handleChange} className="field tnum" />
        </div>
      </div>

      <SlotPicker value={slot} onChange={(v) => { setSlot(v); setSentUrl(null); }} isEn={isEn} idPrefix="appt" />
      <p className="text-[0.9375rem] text-ink-soft">{t('appointment.hours')}</p>

      <div className="relative">
        <label htmlFor="appt-service" className="label">
          {t('appointment.service')}
        </label>
        <select id="appt-service" name="service" required value={form.service} onChange={handleChange} className="field appearance-none pr-10">
          <option value="">{isEn ? 'Select a service' : 'Hizmet seçin'}</option>
          {services.map((s) => (
            <option key={s.slug} value={isEn ? s.titleEn : s.title}>
              {isEn ? s.titleEn : s.title}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 bottom-3.5 w-5 h-5 text-ink-soft" aria-hidden="true" />
      </div>

      <div>
        <label htmlFor="appt-note" className="label">
          {t('appointment.note')}
        </label>
        <textarea id="appt-note" name="note" rows={2} value={form.note} onChange={handleChange} className="field resize-y" />
      </div>

      <hr className="seam" />
      <p className="text-[0.9375rem] text-ink-soft">{t('appointment.hint')}</p>
      <button type="submit" disabled={!slot.time} className="btn btn-shell w-full">
        <WhatsAppIcon className="w-5 h-5" />
        {t('appointment.submit')}
      </button>
      {sentUrl && (
        <div role="status" className="rounded-[12px] bg-lining p-4 text-[0.9375rem] text-ink">
          <p className="font-bold">{t('appointment.success')}</p>
          <p className="mt-1">
            {t('appointment.notOpened')}{' '}
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="link">
              {t('appointment.openWhatsapp')}
            </a>
          </p>
        </div>
      )}
    </form>
  );
};

export default AppointmentForm;
