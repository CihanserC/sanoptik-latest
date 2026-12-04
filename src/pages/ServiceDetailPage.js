import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { Check, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { getServiceBySlug, services } from '../data/services';
import Breadcrumb from '../components/Breadcrumb';
import PageHero from '../components/PageHero';
import QuickAppointment from '../components/QuickAppointment';

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  const { t, isEn } = useLanguage();

  usePageTitle(
    service ? (isEn ? service.titleEn : service.title) : null,
    service ? (isEn ? service.shortEn : service.short) : null
  );

  if (!service) return <Navigate to="/hizmetler" replace />;

  const Icon = service.icon;
  const title = isEn ? service.titleEn : service.title;
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <Breadcrumb items={[{ label: t('nav.services'), href: '/hizmetler' }, { label: title }]} />
      <PageHero title={title} subtitle={isEn ? service.shortEn : service.short}>
        <span className="inline-flex h-20 w-20 items-center justify-center rounded-full border-[1.5px] border-dashed border-foil/40">
          <Icon className="w-9 h-9 text-foil/80" aria-hidden="true" />
        </span>
      </PageHero>

      <section className="bg-lining-soft py-16 lg:py-20">
        <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xl lg:text-[1.375rem] leading-relaxed text-ink max-w-[44ch]">
              {isEn ? service.descriptionEn : service.description}
            </p>
            <h2 className="stamp text-[1.25rem] text-shell mt-12 mb-2">{isEn ? 'What it includes' : 'Neler var'}</h2>
            <ul className="border-t-[1.5px] border-dashed border-shell/25">
              {(isEn ? service.featuresEn : service.features).map((feature) => (
                <li key={feature} className="flex items-center gap-3 py-3.5 border-b-[1.5px] border-dashed border-shell/25 text-lg">
                  <Check className="w-5 h-5 text-shell shrink-0" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            <Link to="/hizmetler" className="mt-8 inline-flex items-center gap-2 min-h-[2.75rem] link">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              {t('cta.allServices')}
            </Link>
          </div>
          <div className="lg:col-span-6">
            <QuickAppointment initialService={title} />
          </div>
        </div>
      </section>

      <nav className="bg-lining-soft pb-20" aria-label={isEn ? 'Other services' : 'Diğer hizmetler'}>
        <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10">
          <h2 className="stamp-sm text-[0.8125rem] text-ink-soft mb-3">{isEn ? 'Other services' : 'Diğer hizmetler'}</h2>
          <ul className="flex flex-wrap gap-2">
            {others.map((s) => (
              <li key={s.slug}>
                <Link to={`/hizmetler/${s.slug}`} className="inline-flex items-center min-h-[2.75rem] px-4 rounded-full border-[1.5px] border-shell/25 text-shell font-bold hover:border-shell hover:bg-lining">
                  {isEn ? s.titleEn : s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
};

export default ServiceDetailPage;
