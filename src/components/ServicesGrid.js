import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SeeAllLink from './SeeAllLink';
import { useLanguage } from '../context/LanguageContext';
import { services } from '../data/services';

const ServicesGrid = ({ limit, showTitle = true }) => {
  const { t, isEn } = useLanguage();
  const items = limit ? services.slice(0, limit) : services;

  return (
    <section className={showTitle ? 'py-16 bg-white' : ''} id="hizmetler">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showTitle && (
          <h2 className="section-title text-center mb-10">
            {t('section.services')}
          </h2>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.slug}
                to={`/hizmetler/${service.slug}`}
                className="group bg-white border border-gray-200 rounded-2xl p-6 hover:border-emerald-700 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <h3 className="flex items-center gap-3 text-xl font-semibold text-gray-900 mb-2">
                  <Icon className="w-6 h-6 shrink-0 text-emerald-700" aria-hidden="true" />
                  {isEn ? service.titleEn : service.title}
                </h3>
                <p className="text-gray-700 text-base leading-relaxed mb-4">
                  {isEn ? service.shortEn : service.short}
                </p>
                <span className="inline-flex items-center gap-1.5 text-emerald-800 font-semibold text-sm group-hover:underline">
                  {t('cta.serviceDetails')}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
        {limit && <SeeAllLink to="/hizmetler">{t('cta.allServices')}</SeeAllLink>}
      </div>
    </section>
  );
};

export default ServicesGrid;
