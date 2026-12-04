import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { faqItems } from '../data/faq';

const FAQ = ({ limit, showTitle = true }) => {
  const { t, isEn } = useLanguage();
  const items = limit ? faqItems.slice(0, limit) : faqItems;

  return (
    <div id="sss">
      {showTitle && (
        <h2 className="stamp title text-shell mb-8">{t('section.faq')}</h2>
      )}
      <div className="border-t-[1.5px] border-dashed border-shell/30">
        {items.map((item, index) => (
          <details key={index} className="group border-b-[1.5px] border-dashed border-shell/30">
            <summary className="flex items-start justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-[1.125rem] font-bold text-ink hover:text-shell">
              <span>{isEn ? item.questionEn : item.question}</span>
              <span className="mt-0.5 shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-shell/40 text-shell transition-transform duration-300 group-open:rotate-45 group-open:bg-shell group-open:text-foil group-open:border-shell">
                <Plus className="w-4 h-4" aria-hidden="true" />
              </span>
            </summary>
            <p className="pb-6 pr-12 text-ink-soft measure">{isEn ? item.answerEn : item.answer}</p>
          </details>
        ))}
      </div>
      {limit && (
        <Link to="/sss" className="mt-6 inline-flex items-center gap-2 min-h-[2.75rem] link">
          {t('cta.allQuestions')}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
};

export default FAQ;
