import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import logo from '../assets/logo.webp';
import { NAV_LINKS, SITE } from '../data/site';
import { useLanguage } from '../context/LanguageContext';

/**
 * The lid of the case: a green shell band with a seam along its lower edge.
 */
const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t, toggleLang, isEn } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false);
    if (mobileOpen) document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const navClass = ({ isActive }) =>
    `stamp-sm relative inline-flex items-center min-h-[2.75rem] px-1 text-[0.8125rem] whitespace-nowrap transition-colors ${
      isActive
        ? 'text-foil after:absolute after:left-1 after:right-1 after:bottom-1.5 after:h-[2px] after:bg-brass-light'
        : 'text-foil/75 hover:text-foil'
    }`;

  return (
    <header className="shell stitch-x sticky top-0 z-50 shadow-[0_8px_20px_-12px_rgba(5,22,16,0.7)]">
      <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4 h-[4.75rem] pb-1">
          <Link to="/" className="flex shrink-0 items-center gap-3 rounded-lg whitespace-nowrap" aria-label="SAN Optik, ana sayfa">
            <img src={logo} alt="" className="h-11 w-11 object-contain" width="44" height="44" />
            <span className="flex flex-col">
              <span className="stamp text-[1.375rem] text-foil leading-none">SAN OPTİK</span>
              <span className="stamp-sm text-[0.6875rem] text-foil/70 mt-1 tracking-[0.18em]">
                {isEn ? 'Bayraklı · Izmir' : 'Bayraklı · İzmir'}
              </span>
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-5" aria-label={isEn ? 'Main' : 'Ana menü'}>
            {NAV_LINKS.map((link) => (
              <NavLink key={link.path} to={link.path} className={navClass}>
                {t(link.labelKey)}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href={`tel:${SITE.phoneRaw}`}
              className="hidden 2xl:inline-flex items-center gap-2 min-h-[2.75rem] px-2 whitespace-nowrap text-foil/85 hover:text-foil tnum"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {SITE.phone}
            </a>
            <button
              type="button"
              onClick={toggleLang}
              lang={isEn ? 'tr' : 'en'}
              className="stamp-sm inline-flex items-center justify-center min-h-[2.75rem] min-w-[2.75rem] px-2 rounded-lg text-[0.8125rem] text-foil/85 hover:text-foil border border-foil/25 hover:border-foil/60"
              aria-label={t('lang.switchLabel')}
            >
              {t('lang.switch')}
            </button>
            <Link to="/randevu" className="btn btn-foil hidden sm:inline-flex min-h-[2.75rem] px-4 text-[0.8125rem] whitespace-nowrap">
              {t('nav.appointment')}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-foil"
              aria-label={mobileOpen ? (isEn ? 'Close menu' : 'Menüyü kapat') : isEn ? 'Open menu' : 'Menüyü aç'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="xl:hidden fixed inset-x-0 top-[4.75rem] bottom-0 z-40 shell overflow-y-auto">
          <nav className="flex flex-col px-5 pt-4 pb-28" aria-label={isEn ? 'Mobile' : 'Mobil menü'}>
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `stamp flex items-center min-h-[3.75rem] text-[1.5rem] border-b border-dashed border-foil/20 ${
                    isActive ? 'text-brass-light' : 'text-foil'
                  }`
                }
              >
                {t(link.labelKey)}
              </NavLink>
            ))}
            <Link to="/randevu" className="btn btn-foil mt-8">
              {t('nav.appointment')}
            </Link>
            <a href={`tel:${SITE.phoneRaw}`} className="btn btn-line mt-3 text-foil">
              <Phone className="w-5 h-5" aria-hidden="true" />
              {SITE.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
