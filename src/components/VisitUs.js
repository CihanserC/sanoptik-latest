import React from 'react';
import { MapPin, Phone, Navigation } from 'lucide-react';
import { SITE } from '../data/site';
import { useLanguage } from '../context/LanguageContext';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';
import { useOpenStatus } from '../utils/openStatus';
import { WhatsAppIcon } from './WhatsAppButton';
import { ClothBand } from './Footer';
import MapFrame from './MapFrame';

const WEEK_TR = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
const WEEK_EN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/** Hours table: one row per weekday, today marked. */
export const WeekHours = ({ isEn, tone = 'cloth' }) => {
  const todayIdx = (new Date().getDay() + 6) % 7; // Monday = 0
  const names = isEn ? WEEK_EN : WEEK_TR;
  return (
    <table className="w-full tnum text-[1rem]">
      <caption className="sr-only">{isEn ? 'Opening hours' : 'Çalışma saatleri'}</caption>
      <tbody>
        {names.map((name, i) => {
          const day = (i + 1) % 7; // JS day index
          const open = SITE.openDays.includes(day);
          const today = i === todayIdx;
          return (
            <tr key={name} className={`border-b border-dashed ${tone === 'cloth' ? 'border-cloth-ink/25' : 'border-shell/20'} ${today ? 'font-bold' : ''}`}>
              <th scope="row" className="text-left font-[inherit] py-2 pr-4">
                {name}
                {today && (
                  <span className="ml-2 align-middle stamp-sm text-[0.6875rem] px-2 py-0.5 rounded-full bg-shell text-foil">
                    {isEn ? 'Today' : 'Bugün'}
                  </span>
                )}
              </th>
              <td className="py-2 text-right">{open ? `${SITE.opensAt} – ${SITE.closesAt}` : isEn ? 'Closed' : 'Kapalı'}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

/**
 * The cloth: everything a neighbour needs to come in, printed like the shop's cleaning cloth.
 */
const VisitUs = () => {
  const { t, isEn } = useLanguage();
  const status = useOpenStatus(isEn);

  return (
    <section className="cloth" aria-labelledby="visit-us-title">
      <ClothBand isEn={isEn} />
      <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="visit-us-title" className="stamp title text-shell">
            {t('visit.title')}
          </h2>
          <p className="mt-4 text-lg text-ink max-w-[44ch]">{t('visit.desc')}</p>

          <p className="mt-8 flex items-center gap-2.5 font-bold text-lg">
            <span className={`w-2.5 h-2.5 rounded-full ${status.open ? 'bg-leaf' : 'border-2 border-ink-soft'}`} aria-hidden="true" />
            {status.label}
          </p>
          <div className="mt-3">
            <WeekHours isEn={isEn} />
          </div>

          <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-6 flex gap-3 link font-normal">
            <MapPin className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true" />
            {SITE.address}
          </a>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a href={buildQuickWhatsAppUrl(isEn)} target="_blank" rel="noopener noreferrer" className="btn btn-shell sm:col-span-2">
              <WhatsAppIcon className="w-5 h-5" />
              {t('cta.whatsappHero')}
            </a>
            <a href={`tel:${SITE.phoneRaw}`} className="btn btn-line text-shell">
              <Phone className="w-5 h-5" aria-hidden="true" />
              {t('cta.callUs')}
            </a>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line text-shell">
              <Navigation className="w-5 h-5" aria-hidden="true" />
              {t('cta.directions')}
            </a>
          </div>
        </div>

        <MapFrame isEn={isEn} className="lg:col-span-7 min-h-[22rem] lg:min-h-full" />
      </div>
    </section>
  );
};

export default VisitUs;
