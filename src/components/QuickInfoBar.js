import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';
import { SITE } from '../data/site';
import { useLanguage } from '../context/LanguageContext';
import { useOpenStatus } from '../utils/openStatus';

const itemClass =
  'flex items-center gap-3 min-h-[3rem] rounded-lg -mx-2 px-2 py-2 transition-colors hover:bg-emerald-50';
const labelClass = 'text-sm font-semibold text-emerald-800 leading-snug';
const valueClass = 'text-sm text-gray-700 leading-snug';

const QuickInfoBar = () => {
  const { t, isEn } = useLanguage();
  const status = useOpenStatus(isEn);

  return (
    <section className="bg-white text-gray-800 border-b border-gray-100" aria-label={t('section.contact')}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1 md:gap-6">
          <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={itemClass}>
            <MapPin className="w-5 h-5 text-emerald-700 flex-shrink-0" aria-hidden="true" />
            <span>
              <span className={`block ${labelClass}`}>{t('cta.directions')}</span>
              <span className={`block ${valueClass}`}>{SITE.address}</span>
            </span>
          </a>
          <div className={`${itemClass} hover:bg-transparent`}>
            <Clock className="w-5 h-5 text-emerald-700 flex-shrink-0" aria-hidden="true" />
            <span>
              <span className={`flex items-center gap-2 ${labelClass}`}>
                <span
                  className={`w-2 h-2 rounded-full ${status.open ? 'bg-emerald-500' : 'bg-amber-500'}`}
                  aria-hidden="true"
                />
                {status.label}
              </span>
              <span className={`block ${valueClass}`}>{isEn ? SITE.hoursEn : SITE.hours}</span>
            </span>
          </div>
          <a href={`tel:${SITE.phoneRaw}`} className={itemClass}>
            <Phone className="w-5 h-5 text-emerald-700 flex-shrink-0" aria-hidden="true" />
            <span>
              <span className={`block ${labelClass}`}>{t('cta.callUs')}</span>
              <span className={`block ${valueClass}`}>{SITE.phone}</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default QuickInfoBar;
