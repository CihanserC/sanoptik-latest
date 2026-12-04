import React, { useState } from 'react';
import { ChevronDown, Plus } from 'lucide-react';
import SlotPicker from './SlotPicker';
import { WhatsAppIcon } from './WhatsAppButton';
import { useLanguage } from '../context/LanguageContext';
import { services } from '../data/services';
import { nextOpenDays, firstFreeSlot, dayParts } from '../utils/slots';
import { buildSlotRequestMessage, buildWhatsAppUrl } from '../utils/whatsapp';

/**
 * The care card tucked in the open case: pick a day and a time, send it on WhatsApp.
 */
const QuickAppointment = ({ initialService = '' }) => {
  const { t, isEn } = useLanguage();
  const [slot, setSlot] = useState(() => {
    const date = nextOpenDays(1)[0];
    return { date, time: firstFreeSlot(date) };
  });
  const [service, setService] = useState(initialService);
  const [showService, setShowService] = useState(Boolean(initialService));
  const [sentUrl, setSentUrl] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    const url = buildWhatsAppUrl(
      buildSlotRequestMessage({ dayLabel: dayParts(slot.date, isEn).long, time: slot.time, service }, isEn)
    );
    window.open(url, '_blank', 'noopener,noreferrer');
    setSentUrl(url);
  };

  return (
    <form onSubmit={submit} className="insert p-4 sm:p-5" aria-labelledby="quick-appt-title">
      <div className="flex items-baseline justify-between gap-3 mb-3">
        <h2 id="quick-appt-title" className="stamp text-[1.125rem] text-shell">
          {t('appointment.title')}
        </h2>
        <span className="hidden sm:inline text-[0.875rem] text-ink-soft">{isEn ? '30-minute slots' : '30 dakikalık aralıklar'}</span>
      </div>

      <SlotPicker value={slot} onChange={(v) => { setSlot(v); setSentUrl(null); }} isEn={isEn} idPrefix="quick" />

      <div className={`mt-4 grid gap-3 ${showService ? 'sm:grid-cols-[1fr_auto]' : 'sm:grid-cols-[auto_1fr]'} sm:items-center`}>
        {showService ? (
          <div className="relative">
            <label htmlFor="quick-service" className="sr-only">
              {t('appointment.service')}
            </label>
            <select
              id="quick-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="field appearance-none pr-10 min-h-[3.25rem]"
            >
              <option value="">{isEn ? 'Service (optional)' : 'Hizmet (isteğe bağlı)'}</option>
              {services.map((s) => (
                <option key={s.slug} value={isEn ? s.titleEn : s.title}>
                  {isEn ? s.titleEn : s.title}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-soft" aria-hidden="true" />
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setShowService(true)}
            className="order-2 sm:order-none inline-flex items-center gap-1.5 min-h-[2.75rem] text-[0.9375rem] font-bold text-shell hover:underline justify-self-start"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            {isEn ? 'Add a service' : 'Hizmet ekle'}
          </button>
        )}
        <button type="submit" className="btn btn-shell" disabled={!slot.time}>
          <WhatsAppIcon className="w-5 h-5" />
          {t('appointment.submit')}
        </button>
      </div>

      <p className="mt-3 text-[0.9375rem] text-ink-soft" aria-live="polite">
        {sentUrl ? (
          <>
            {t('appointment.success')}{' '}
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="link">
              {t('appointment.openWhatsapp')}
            </a>
          </>
        ) : (
          t('appointment.hint')
        )}
      </p>
    </form>
  );
};

export default QuickAppointment;
