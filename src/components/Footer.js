import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Instagram } from 'lucide-react';
import { SITE, FOOTER_LINKS } from '../data/site';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t, isEn } = useLanguage();

  return (
    <footer className="bg-emerald-900">
      <div className="text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-display text-3xl sm:text-4xl font-semibold text-center mb-8 text-balance">
            {t('footer.signoff')}
          </p>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-2/5">
              <h2 className="font-sans text-xl font-semibold mb-4">{t('footer.contactUs')}</h2>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-1 shrink-0 text-emerald-300" aria-hidden="true" />
                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm underline decoration-white/40 underline-offset-4 hover:decoration-white"
                  >
                    {SITE.address}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  <a href={`tel:${SITE.phoneRaw}`} className="text-sm hover:text-emerald-200 transition-colors">
                    {SITE.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  <span className="text-sm">{isEn ? SITE.hoursEn : SITE.hours}</span>
                </div>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white hover:text-emerald-200 transition-colors"
                >
                  <Instagram className="w-4 h-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  <span className="text-sm font-semibold">@san_optikk</span>
                </a>
                <Link
                  to="/randevu"
                  className="mt-2 inline-flex items-center min-h-[2.75rem] px-5 bg-white text-emerald-900 rounded-full text-sm font-semibold hover:bg-emerald-50 transition-colors"
                >
                  {t('nav.appointment')}
                </Link>
              </div>
            </div>

            <div className="md:w-3/5 h-[300px]">
              <iframe
                title="San Optik Konum Haritası"
                src={SITE.mapsEmbed}
                className="w-full h-full rounded-lg shadow-lg"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-emerald-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span className="text-xs text-white">
            &copy; {currentYear} SAN Optik. {t('footer.rights')}
          </span>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-1" aria-label={isEn ? 'Footer' : 'Alt menü'}>
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="inline-flex items-center min-h-[2.75rem] text-sm text-white hover:text-emerald-200 transition-colors"
              >
                {t(link.labelKey)}
              </Link>
            ))}
            <Link
              to="/gizlilik"
              className="inline-flex items-center min-h-[2.75rem] text-sm text-white hover:text-emerald-200 transition-colors"
            >
              {t('footer.privacy')}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
