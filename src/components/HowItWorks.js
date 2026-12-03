import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { howItWorksSteps } from '../data/services';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';

const HowItWorks = () => {
  const { t, isEn } = useLanguage();

  return (
    <section className="py-16 bg-emerald-50" id="nasil-calisir">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title text-center mb-12">
          {t('section.howItWorks')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {howItWorksSteps.map((step) => (
            <div key={step.step} className="relative text-center">
              <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-4">
                {step.step}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {isEn ? step.titleEn : step.title}
              </h3>
              <p className="text-base text-gray-700 max-w-[32ch] mx-auto">
                {isEn ? step.descEn : step.desc}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <a
            href={buildQuickWhatsAppUrl(isEn)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[3rem] px-6 rounded-full bg-emerald-800 text-white font-semibold hover:bg-emerald-900 transition-colors"
          >
            {t('cta.requestOnWhatsapp')}
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
