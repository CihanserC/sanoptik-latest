import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import PageHero from '../components/PageHero';
import Breadcrumb from '../components/Breadcrumb';
import AppointmentForm from '../components/AppointmentForm';
import { WeekHours } from '../components/VisitUs';
import { SITE } from '../data/site';

const AppointmentPage = () => {
  const { t, isEn } = useLanguage();
  usePageTitle(isEn ? 'Book Appointment' : 'Randevu Al', isEn ? 'Book an appointment at SAN Optik.' : 'SAN Optik\'te randevu alın.');

  return (
    <>
      <Breadcrumb items={[{ label: t('appointment.title') }]} />
      <PageHero
        title={t('appointment.title')}
        subtitle={isEn ? 'Fill out the form and send your request via WhatsApp.' : 'Formu doldurun, talebinizi WhatsApp üzerinden iletin.'}
      />
      <section className="bg-lining-soft py-14 lg:py-20">
        <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AppointmentForm />
          </div>
          <aside className="lg:col-span-5 lg:pl-6">
            <h2 className="stamp text-[1.25rem] text-shell">{t('quick.hours')}</h2>
            <div className="mt-3">
              <WeekHours isEn={isEn} tone="lining" />
            </div>
            <p className="mt-8 text-ink-soft">{t('appointment.hint')}</p>
            <p className="mt-4">
              {isEn ? 'Prefer to talk?' : 'Konuşmayı mı tercih edersiniz?'}{' '}
              <a href={`tel:${SITE.phoneRaw}`} className="link tnum">{SITE.phone}</a>
            </p>
            <p className="mt-4">
              {isEn ? 'Not sure which frame?' : 'Hangi çerçeve, emin değil misiniz?'}{' '}
              <Link to="/cerceve-testi" className="link">{isEn ? 'Take the frame quiz' : 'Çerçeve testini çözün'}</Link>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
};

export default AppointmentPage;
