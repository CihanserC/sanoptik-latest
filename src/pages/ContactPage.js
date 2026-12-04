import React from 'react';
import { MapPin, Phone, Instagram } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { SITE } from '../data/site';
import PageHero from '../components/PageHero';
import Breadcrumb from '../components/Breadcrumb';
import AppointmentForm from '../components/AppointmentForm';
import GoogleReviews from '../components/GoogleReviews';
import MapFrame from '../components/MapFrame';
import { WeekHours } from '../components/VisitUs';
import { useOpenStatus } from '../utils/openStatus';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from '../components/WhatsAppButton';

const ContactPage = () => {
  const { t, isEn } = useLanguage();
  const status = useOpenStatus(isEn);
  usePageTitle(
    isEn ? 'Contact' : 'İletişim',
    isEn ? 'Contact SAN Optik in Bayraklı, Izmir.' : 'İzmir Bayraklı SAN Optik iletişim bilgileri.'
  );

  const row = 'flex gap-4 py-4 border-b-[1.5px] border-dashed border-shell/25';

  return (
    <>
      <Breadcrumb items={[{ label: t('nav.contact') }]} />
      <PageHero title={t('section.contact')} subtitle={SITE.address}>
        <p className="inline-flex items-center gap-2.5 font-bold text-lg text-foil">
          <span className={`w-2.5 h-2.5 rounded-full ${status.open ? 'bg-[#7fd1a6]' : 'border-2 border-foil/70'}`} aria-hidden="true" />
          {status.label}
        </p>
      </PageHero>

      <section className="bg-lining-soft py-16 lg:py-20">
        <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="stamp title text-shell">{t('footer.contactUs')}</h2>
            <ul className="mt-6 border-t-[1.5px] border-dashed border-shell/25 text-lg">
              <li className={row}>
                <MapPin className="w-5 h-5 mt-1 shrink-0 text-shell" aria-hidden="true" />
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="link font-normal">{SITE.address}</a>
              </li>
              <li className={row}>
                <Phone className="w-5 h-5 mt-1 shrink-0 text-shell" aria-hidden="true" />
                <a href={`tel:${SITE.phoneRaw}`} className="link tnum">{SITE.phone}</a>
              </li>
              <li className={row}>
                <WhatsAppIcon className="w-5 h-5 mt-1 shrink-0 text-shell" />
                <a href={buildQuickWhatsAppUrl(isEn)} target="_blank" rel="noopener noreferrer" className="link">{t('cta.whatsappHero')}</a>
              </li>
              <li className={row}>
                <Instagram className="w-5 h-5 mt-1 shrink-0 text-shell" aria-hidden="true" />
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="link">@san_optikk</a>
              </li>
            </ul>

            <h3 className="stamp-sm text-[0.8125rem] text-ink-soft mt-10 mb-1">{t('quick.hours')}</h3>
            <WeekHours isEn={isEn} tone="lining" />
          </div>

          <div className="lg:col-span-7">
            <h2 className="stamp title text-shell mb-6">{t('appointment.title')}</h2>
            <AppointmentForm />
          </div>
        </div>
      </section>

      <section className="bg-lining-soft pb-10">
        <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10">
          <MapFrame isEn={isEn} className="h-[24rem] lg:h-[30rem]" />
        </div>
      </section>

      <section className="bg-lining-soft pb-20">
        <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10">
          <GoogleReviews />
        </div>
      </section>
    </>
  );
};

export default ContactPage;
