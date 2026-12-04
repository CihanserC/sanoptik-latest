import React from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, CalendarDays } from 'lucide-react';
import { WhatsAppIcon } from '../WhatsAppButton';
import { FaceShapeIcon, FrameIcon } from './shapes';
import { FACE_SHAPES, FRAME_STYLES, AVOID_TEXT, findOption } from '../../data/frameQuiz';
import { brands } from '../../data/brands';
import { recommendFrames, recommendBrands, effectiveStyle } from '../../utils/frameRecommend';
import { buildQuizResultMessage, buildWhatsAppUrl } from '../../utils/whatsapp';

const QuizResult = ({ answers, fromCamera, alt, isEn, onRestart }) => {
  const shape = FACE_SHAPES[answers.face];
  const frames = recommendFrames(answers);
  const matches = recommendBrands(brands, answers);
  const name = (o) => (isEn ? o.nameEn : o.name);
  const usage = findOption('usage', answers.usage);
  const style = findOption('style', effectiveStyle(answers));

  const waUrl = buildWhatsAppUrl(
    buildQuizResultMessage(
      {
        faceShape: name(shape),
        frames: frames.map((f) => name(FRAME_STYLES[f])),
        usage: usage && (isEn ? usage.labelEn : usage.label),
        style: style && (isEn ? style.labelEn : style.label),
      },
      isEn
    )
  );

  return (
    <div>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="stamp-sm text-[0.8125rem] text-leaf">
            {fromCamera ? (isEn ? 'Estimated face shape' : 'Tahmini yüz şekliniz') : isEn ? 'Your face shape' : 'Yüz şekliniz'}
          </p>
          <h2 className="mt-2 stamp title text-shell">{name(shape)}</h2>
          {alt && FACE_SHAPES[alt] && (
            <p className="mt-2 text-ink-soft">
              {isEn ? `Close to ${name(FACE_SHAPES[alt]).toLowerCase()} as well.` : `${name(FACE_SHAPES[alt])} yüze de yakın.`}
            </p>
          )}
          <p className="mt-4 text-lg text-ink max-w-[52ch]">{isEn ? shape.whyEn : shape.why}</p>
        </div>
        <div className="hidden sm:flex lg:col-span-5 justify-center lg:justify-end">
          <FaceShapeIcon shape={answers.face} className="w-28 sm:w-32 text-shell" />
        </div>
      </div>

      <h3 className="mt-12 stamp text-[1.25rem] text-shell">{isEn ? 'Frames to try first' : 'Önce bunları deneyin'}</h3>
      <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {frames.map((f, i) => (
          <li key={f} className="insert px-5 py-5 flex sm:flex-col items-center gap-4 sm:gap-3 sm:text-center">
            <FrameIcon frame={f} className="w-28 shrink-0 text-shell" />
            <span>
              <span className="block font-bold text-[1.0625rem] text-ink">{name(FRAME_STYLES[f])}</span>
              {i === 0 && <span className="block text-[0.875rem] text-leaf font-bold">{isEn ? 'Best match' : 'En uygun'}</span>}
              {FRAME_STYLES[f].note && (
                <span className="block mt-1 text-[0.875rem] text-ink-soft">{isEn ? FRAME_STYLES[f].noteEn : FRAME_STYLES[f].note}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-ink-soft max-w-[64ch]">
        <span className="font-bold text-ink">{isEn ? 'Better to skip: ' : 'Dikkat: '}</span>
        {AVOID_TEXT[shape.avoid][isEn ? 'en' : 'tr']}
      </p>

      {matches.length > 0 && (
        <>
          <h3 className="mt-12 stamp text-[1.25rem] text-shell">
            {style ? (isEn ? 'Our brands for this style' : 'Bu tarza uygun markalarımız') : isEn ? 'Our brands for this use' : 'Bu kullanıma uygun markalarımız'}
          </h3>
          <p className="mt-2 text-ink-soft max-w-[60ch]">
            {isEn
              ? "Which of their models come in these shapes? We'll show you in the shop."
              : 'Hangi modellerinde bu şekiller var, mağazada gösterelim.'}
          </p>
          <ul className="mt-5 grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
            {matches.map((brand) => (
              <li key={brand.slug}>
                <Link
                  to={`/markalar/${brand.slug}`}
                  className="group flex flex-col h-full rounded-[14px] bg-white shadow-[0_1px_2px_rgba(15,59,44,0.08)] transition-shadow hover:shadow-[0_0_0_2px_#0F3B2C,0_10px_24px_-12px_rgba(15,59,44,0.35)]"
                >
                  <span className="flex-1 flex items-center justify-center h-20 px-3 overflow-hidden">
                    {brand.image && (
                      <img src={brand.image} alt="" className="max-w-[92%] max-h-full object-contain" loading="lazy" decoding="async" />
                    )}
                  </span>
                  <span className="border-t border-dashed border-shell/20 px-2 py-1.5 text-center text-[0.8125rem] font-bold text-ink-soft group-hover:text-shell">
                    {brand.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="mt-12 insert p-5 sm:p-6">
        <p className="text-ink max-w-[60ch]">
          {isEn
            ? "This is a starting point. The right pair is found by trying frames on, and we'll help you do that in the shop."
            : 'Bu bir ön öneri. Doğru gözlük denerek bulunur; mağazada birlikte deneyelim.'}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-shell">
            <WhatsAppIcon className="w-5 h-5" />
            {isEn ? 'Send result on WhatsApp' : "Sonucu WhatsApp'tan gönder"}
          </a>
          <Link to="/randevu" className="btn btn-line text-shell">
            <CalendarDays className="w-5 h-5" aria-hidden="true" />
            {isEn ? 'Book a visit' : 'Randevu iste'}
          </Link>
          <button type="button" onClick={onRestart} className="inline-flex items-center gap-2 min-h-[2.75rem] px-2 link">
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            {isEn ? 'Start over' : 'Testi tekrarla'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizResult;
