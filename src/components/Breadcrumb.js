import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/** Sits on the top edge of the page's lid band, above the PageHero title. */
const Breadcrumb = ({ items }) => {
  const { t, isEn } = useLanguage();

  return (
    <nav aria-label={isEn ? 'Breadcrumb' : 'Konum'} className="bg-[#144734] text-foil">
      <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10 pt-5">
        <ol className="flex items-center flex-wrap gap-x-1.5 gap-y-1 text-[0.9375rem]">
          <li>
            <Link to="/" className="text-foil/75 hover:text-foil hover:underline">
              {t('breadcrumb.home')}
            </Link>
          </li>
          {items.map((item, i) => (
            <li key={i} className="flex items-center gap-1.5">
              <ChevronRight className="w-4 h-4 text-foil/45" aria-hidden="true" />
              {item.href ? (
                <Link to={item.href} className="text-foil/75 hover:text-foil hover:underline">
                  {item.label}
                </Link>
              ) : (
                <span className="text-foil" aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
};

export default Breadcrumb;
