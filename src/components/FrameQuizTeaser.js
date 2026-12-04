import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { FrameIcon } from './quiz/shapes';

/** A closed case on the lining: the invitation to the frame quiz. */
const FrameQuizTeaser = () => {
  const { isEn } = useLanguage();

  return (
    <section className="bg-lining-soft pb-20 lg:pb-28" aria-labelledby="quiz-teaser-title">
      <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10">
        <div className="shell stitch rounded-[2rem] px-6 py-10 sm:px-10 lg:px-14 lg:py-12 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 relative z-10">
            <h2 id="quiz-teaser-title" className="stamp title text-foil">
              {isEn ? 'Which frame suits you?' : 'Hangi çerçeve size yakışır?'}
            </h2>
            <p className="mt-4 text-lg text-foil/85 max-w-[46ch]">
              {isEn
                ? 'Find your face shape, by hand or with your camera, and see which frames to try first. Up to four steps, about a minute.'
                : 'Yüz şeklinizi kendiniz seçin ya da kamerayla bulun, önce hangi çerçeveleri denemeniz gerektiğini görün. En fazla dört adım, yaklaşık bir dakika.'}
            </p>
            <Link to="/cerceve-testi" className="btn btn-foil mt-7">
              {isEn ? 'Take the quiz' : 'Testi çöz'}
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-5 relative z-10 grid grid-cols-2 gap-x-6 gap-y-4 text-foil/90 max-w-[22rem] lg:ml-auto" aria-hidden="true">
            {['wayfarer', 'round', 'catEye', 'aviator'].map((f) => (
              <FrameIcon key={f} frame={f} className="w-full" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FrameQuizTeaser;
