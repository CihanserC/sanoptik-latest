import React from 'react';
import { MapPin, Phone, Navigation, Clock } from 'lucide-react';
import { SITE } from '../data/site';
import { useLanguage } from '../context/LanguageContext';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';
import { useOpenStatus } from '../utils/openStatus';
import { WhatsAppIcon } from './WhatsAppButton';

/**
 * Mid-page "find us" block: everything a neighbour needs to decide to come in,
 * placed right after the brand range instead of only in the footer.
 */
const VisitUs = () => {
  const { t, isEn } = useLanguage();
  const status = useOpenStatus(isEn);

  return (
    <section className="bg-emerald-950 text-white" aria-labelledby="visit-us-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <h2 id="visit-us-title" className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight tracking-[-0.02em] text-white">
            {t('visit.title')}
          </h2>
          <p className="mt-4 max-w-[52ch] text-emerald-50/85">{t('visit.desc')}</p>

          <dl className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="flex gap-3">
              <MapPin className="w-5 h-5 mt-0.5 text-emerald-300 flex-shrink-0" aria-hidden="true" />
              <div>
                <dt className="sr-only">{t('quick.location')}</dt>
                <dd>
                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-emerald-300/60 underline-offset-4 hover:decoration-emerald-200"
                  >
                    {SITE.address}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock className="w-5 h-5 mt-0.5 text-emerald-300 flex-shrink-0" aria-hidden="true" />
              <div>
                <dt className="sr-only">{t('quick.hours')}</dt>
                <dd>
                  <span className="flex items-center gap-2 font-semibold">
                    <span
                      className={`w-2 h-2 rounded-full ${status.open ? 'bg-emerald-300' : 'bg-amber-300'}`}
                      aria-hidden="true"
                    />
                    {status.label}
                  </span>
                  <span className="block text-emerald-50/80">{isEn ? SITE.hoursEn : SITE.hours}</span>
                  <span className="block text-emerald-50/80">{t('visit.sundayClosed')}</span>
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="grid gap-3">
          <a
            href={buildQuickWhatsAppUrl(isEn)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 min-h-[3.25rem] px-6 rounded-full bg-white text-emerald-950 font-semibold hover:bg-emerald-50 transition-colors"
          >
            <WhatsAppIcon className="w-5 h-5 text-[#1DA851]" />
            {t('cta.whatsappHero')}
          </a>
          <div className="grid grid-cols-2 gap-3">
            <a
              href={`tel:${SITE.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 min-h-[3.25rem] px-4 rounded-full border border-white/50 font-semibold hover:bg-white/10 transition-colors"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              {t('cta.callUs')}
            </a>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[3.25rem] px-4 rounded-full border border-white/50 font-semibold hover:bg-white/10 transition-colors"
            >
              <Navigation className="w-5 h-5" aria-hidden="true" />
              {t('cta.directions')}
            </a>
          </div>
          <p className="text-center text-sm text-emerald-50/75">
            <a href={`tel:${SITE.phoneRaw}`} className="hover:text-white">{SITE.phone}</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default VisitUs;
