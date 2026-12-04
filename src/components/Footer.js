import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Instagram } from 'lucide-react';
import { SITE, NAV_LINKS, FOOTER_LINKS } from '../data/site';
import { useLanguage } from '../context/LanguageContext';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppButton';

/** The printed edge of the microfibre cloth: the shop's name and street, repeated. */
export const ClothBand = ({ isEn, className = '' }) => {
  const unit = isEn
    ? ['SAN Optik', 'Your eyes matter to us', 'Adalet, Bayraklı', SITE.phone]
    : ['SAN Optik', 'Gözleriniz bizim için değerli', 'Adalet Mah. Bayraklı', SITE.phone];
  const row = Array.from({ length: 4 }, () => unit).flat();
  return (
    <div className={`overflow-hidden border-y border-dashed border-cloth-ink/30 py-2.5 ${className}`} aria-hidden="true">
      <p className="cloth-band flex gap-6">
        {row.map((word, i) => (
          <span key={i} className="flex items-center gap-6">
            {word}
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-cloth-ink/50" />
          </span>
        ))}
      </p>
    </div>
  );
};

const Footer = () => {
  const year = new Date().getFullYear();
  const { t, isEn } = useLanguage();

  return (
    <footer className="cloth">
      <ClothBand isEn={isEn} className="mt-0" />
      <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="stamp title text-shell">{t('footer.signoff')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/randevu" className="btn btn-shell">
              {t('nav.appointment')}
            </Link>
            <a
              href={buildQuickWhatsAppUrl(isEn)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line text-shell"
            >
              <WhatsAppIcon className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-4">
          <h2 className="stamp-sm text-[0.8125rem] text-cloth-ink mb-4">{t('footer.contactUs')}</h2>
          <ul className="space-y-3.5">
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-shell" aria-hidden="true" />
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="link font-normal">
                {SITE.address}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="w-5 h-5 mt-0.5 shrink-0 text-shell" aria-hidden="true" />
              <a href={`tel:${SITE.phoneRaw}`} className="link tnum">
                {SITE.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="w-5 h-5 mt-0.5 shrink-0 text-shell" aria-hidden="true" />
              <span>
                {isEn ? SITE.hoursEn : SITE.hours}
                <span className="block text-ink-soft">{t('visit.sundayClosed')}</span>
              </span>
            </li>
            <li className="flex gap-3">
              <Instagram className="w-5 h-5 mt-0.5 shrink-0 text-shell" aria-hidden="true" />
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="link">
                @san_optikk
              </a>
            </li>
          </ul>
        </div>

        <nav className="lg:col-span-3" aria-label={isEn ? 'Site' : 'Site haritası'}>
          <h2 className="stamp-sm text-[0.8125rem] text-cloth-ink mb-4">SAN Optik</h2>
          <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-6">
            {[...NAV_LINKS, ...FOOTER_LINKS].map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="inline-flex items-center min-h-[2.75rem] text-ink hover:text-shell hover:underline">
                  {t(link.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-dashed border-cloth-ink/30">
        <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10 py-3 flex flex-col sm:flex-row justify-between items-center gap-1 text-[0.9375rem] text-ink-soft">
          <span>
            &copy; {year} SAN Optik. {t('footer.rights')}
          </span>
          <Link to="/gizlilik" className="inline-flex items-center min-h-[2.75rem] hover:text-shell hover:underline">
            {t('footer.privacy')}
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
