import React from 'react';
import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { SITE } from '../data/site';
import { useLanguage } from '../context/LanguageContext';
import { useOpenStatus } from '../utils/openStatus';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppButton';

/** Closing strip for inner pages: where the shop is, whether it is open, and how to reach it. */
const ContactStrip = () => {
  const { t, isEn } = useLanguage();
  const status = useOpenStatus(isEn);

  return (
    <section className="bg-lining-soft px-3 sm:px-5 lg:px-6 pb-16 pt-4" aria-labelledby="contact-strip-title">
      <div className="lining rounded-[2rem] sm:rounded-[2.75rem] max-w-[90rem] mx-auto shadow-[inset_0_8px_22px_-10px_rgba(10,42,31,0.35)]">
        <div className="max-w-case mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 id="contact-strip-title" className="stamp title text-shell">
              {t('visit.title')}
            </h2>
            <p className="mt-3 text-ink-soft">
              <span className="flex items-center gap-2 font-bold text-ink">
                <span className={`w-2.5 h-2.5 rounded-full ${status.open ? 'bg-leaf' : 'border-2 border-ink-soft'}`} aria-hidden="true" />
                {status.label}
              </span>
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="block mt-1 hover:text-shell hover:underline">
                {SITE.address}
              </a>
            </p>
          </div>
          <div className="lg:col-span-7 flex flex-wrap lg:justify-end gap-3">
            <a href={buildQuickWhatsAppUrl(isEn)} target="_blank" rel="noopener noreferrer" className="btn btn-shell">
              <WhatsAppIcon className="w-5 h-5" />
              {t('cta.whatsappHero')}
            </a>
            <Link to="/randevu" className="btn btn-line text-shell">
              {t('nav.appointment')}
            </Link>
            <a href={`tel:${SITE.phoneRaw}`} className="btn btn-line text-shell">
              <Phone className="w-5 h-5" aria-hidden="true" />
              {t('cta.callUs')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactStrip;
