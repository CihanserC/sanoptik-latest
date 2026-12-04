import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, Navigation } from 'lucide-react';
import { SITE } from '../data/site';
import { useLanguage } from '../context/LanguageContext';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppButton';

/** Phone-width only: the three ways to reach the shop, on a strip of shell. */
const StickyMobileCTA = () => {
  const { t, isEn } = useLanguage();
  const { pathname } = useLocation();
  const [cardInView, setCardInView] = useState(false);

  // On the home page the hero card already offers WhatsApp: keep the bar out of its way.
  useEffect(() => {
    setCardInView(false);
    const card = document.querySelector('form[aria-labelledby="quick-appt-title"]');
    if (!card || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => setCardInView(entry.isIntersecting), { threshold: 0.15 });
    io.observe(card);
    return () => io.disconnect();
  }, [pathname]);

  const item = 'flex flex-col items-center justify-center gap-1 min-h-[3.75rem] text-foil on-shell';

  return (
    <div className={`md:hidden fixed bottom-0 inset-x-0 z-50 shell border-t border-dashed border-foil/25 safe-bottom transition-transform duration-300 ${cardInView ? 'translate-y-full' : ''}`} inert={cardInView}>
      <div className="grid grid-cols-3">
        <a href={`tel:${SITE.phoneRaw}`} className={item}>
          <Phone className="w-5 h-5" aria-hidden="true" />
          <span className="stamp-sm text-[0.75rem]">{t('cta.call')}</span>
        </a>
        <a href={buildQuickWhatsAppUrl(isEn)} target="_blank" rel="noopener noreferrer" className={`${item} bg-foil/10`}>
          <WhatsAppIcon className="w-5 h-5" />
          <span className="stamp-sm text-[0.75rem]">WhatsApp</span>
        </a>
        <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={item}>
          <Navigation className="w-5 h-5" aria-hidden="true" />
          <span className="stamp-sm text-[0.75rem]">{t('cta.directions')}</span>
        </a>
      </div>
    </div>
  );
};

export default StickyMobileCTA;
