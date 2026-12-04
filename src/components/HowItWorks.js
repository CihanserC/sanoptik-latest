import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { howItWorksSteps } from '../data/services';

/**
 * Personal attention, told plainly: the owner's paragraph beside the care card
 * that lists what happens at the shop, in order.
 */
const HowItWorks = () => {
  const { t, isEn } = useLanguage();

  return (
    <section className="bg-lining-soft py-20 lg:py-28" aria-labelledby="how-title">
      <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <h2 id="how-title" className="stamp title text-shell">
            {t('section.howItWorks')}
          </h2>
          <p className="mt-6 text-xl lg:text-[1.375rem] leading-relaxed text-ink max-w-[40ch]">
            {isEn
              ? 'Choosing glasses takes time. At SAN Optik we try frames on with you, talk through your prescription and routine, and help you find the pair that suits you, from sunglasses to progressive lenses.'
              : "Gözlük seçmek zaman ister. SAN Optik'te çerçeveleri sizinle birlikte deniyor, numaranızı ve günlük kullanımınızı konuşuyor, güneş gözlüğünden progresif camlara kadar size yakışanı birlikte buluyoruz."}
          </p>
          <Link to="/hakkimizda" className="mt-6 inline-flex items-center gap-2 min-h-[2.75rem] link">
            {t('cta.details')}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <ol className="lg:col-span-6 insert px-6 sm:px-8 py-2">
          {howItWorksSteps.map((step, i) => (
            <li key={step.step} className={`flex gap-5 py-6 ${i > 0 ? 'border-t-[1.5px] border-dashed border-shell/25' : ''}`}>
              <span
                className="shrink-0 flex items-center justify-center w-11 h-11 rounded-full bg-shell text-foil stamp text-[1.125rem] ring-2 ring-shell/25 ring-offset-2 ring-offset-[#fbfcf9]"
                aria-hidden="true"
              >
                {step.step}
              </span>
              <div>
                <h3 className="stamp text-[1.125rem] text-shell">{isEn ? step.titleEn : step.title}</h3>
                <p className="mt-1.5 text-ink-soft">{isEn ? step.descEn : step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
