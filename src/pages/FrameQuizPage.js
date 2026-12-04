import React, { Suspense, lazy, useEffect, useReducer, useRef } from 'react';
import { ArrowLeft, ArrowRight, Camera, Hand } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import PageHero from '../components/PageHero';
import Breadcrumb from '../components/Breadcrumb';
import OptionCards from '../components/quiz/OptionCards';
import QuizResult from '../components/quiz/QuizResult';
import { FaceShapeIcon } from '../components/quiz/shapes';
import { FACE_SHAPES, FACE_ORDER, QUESTIONS } from '../data/frameQuiz';
import { SKIPS_STYLE } from '../utils/frameRecommend';

// The camera step pulls in MediaPipe; keep it out of everyone else's download.
const FaceCamera = lazy(() => import('../components/quiz/FaceCamera'));

// Sport and kids skip the style question, so the steps depend on the answers so far.
const stepsFor = (answers) => ['face', ...QUESTIONS.map((q) => q.id).filter((id) => !(id === 'style' && SKIPS_STYLE.includes(answers.usage)))];
const initial = { step: 'intro', answers: {}, fromCamera: false, alt: null };

const reducer = (state, action) => {
  switch (action.type) {
    case 'go':
      return { ...state, step: action.step };
    case 'answer': {
      const answers = { ...state.answers, [action.id]: action.value };
      // A style picked before switching to sport or kids would otherwise linger in the result.
      if (action.id === 'usage' && SKIPS_STYLE.includes(action.value)) delete answers.style;
      return { ...state, answers, ...(action.id === 'face' ? { fromCamera: false, alt: null } : {}) };
    }
    case 'camera':
      return { ...state, step: 'face', answers: { ...state.answers, face: action.shape }, fromCamera: true, alt: action.alt };
    case 'next': {
      const steps = stepsFor(state.answers);
      return { ...state, step: steps[steps.indexOf(state.step) + 1] || 'result' };
    }
    case 'back': {
      const steps = stepsFor(state.answers);
      const i = steps.indexOf(state.step);
      return { ...state, step: i > 0 ? steps[i - 1] : 'intro' };
    }
    case 'restart':
      return initial;
    default:
      return state;
  }
};

const FrameQuizPage = () => {
  const { isEn } = useLanguage();
  const [state, dispatch] = useReducer(reducer, initial);
  const panelRef = useRef(null);
  const firstRender = useRef(true);

  usePageTitle(
    isEn ? 'Which frame suits you?' : 'Hangi çerçeve size yakışır?',
    isEn
      ? 'Find your face shape, manually or with your camera, and see which frame shapes and brands at SAN Optik suit you.'
      : "Yüz şeklinizi kendiniz seçin ya da kamerayla bulun; SAN Optik'te size yakışacak çerçeve şekillerini ve markaları görün."
  );

  // Each step replaces the panel: move focus to it so keyboard and screen reader users follow along.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    panelRef.current?.focus({ preventScroll: true });
    const top = panelRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 || top > window.innerHeight * 0.4) {
      panelRef.current?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }, [state.step]);

  const { step, answers } = state;
  const STEPS = stepsFor(answers);
  const stepIndex = STEPS.indexOf(step);
  const question = QUESTIONS.find((q) => q.id === step);
  const tx = (o, key) => (isEn ? o[`${key}En`] : o[key]);

  const faceOptions = FACE_ORDER.map((key) => ({
    value: key,
    label: tx(FACE_SHAPES[key], 'name'),
    desc: tx(FACE_SHAPES[key], 'desc'),
    icon: <FaceShapeIcon shape={key} className="w-14 h-[4.25rem]" />,
    badge: state.fromCamera && answers.face === key ? (isEn ? 'Estimate' : 'Tahmin') : null,
  }));

  return (
    <>
      <Breadcrumb items={[{ label: isEn ? 'Frame quiz' : 'Çerçeve testi' }]} />
      <PageHero
        title={isEn ? 'Which frame suits you?' : 'Hangi çerçeve size yakışır?'}
        subtitle={
          isEn
            ? 'Up to four short steps: your face shape, then how you will wear them. You get frame shapes to try and brands we carry that suit your style.'
            : 'En fazla dört kısa adım: önce yüz şekliniz, sonra gözlüğü nasıl kullanacağınız. Sonunda denemeniz gereken çerçeve şekillerini ve tarzınıza uygun markalarımızı görürsünüz.'
        }
      />

      <section className="bg-lining-soft py-12 lg:py-16">
        <div className="max-w-[60rem] mx-auto px-4 sm:px-6 lg:px-10">
          {stepIndex >= 0 && (
            <div className="mb-8">
              <p className="text-[0.9375rem] font-bold text-ink-soft tnum">
                {isEn ? `Step ${stepIndex + 1} of ${STEPS.length}` : `Adım ${stepIndex + 1} / ${STEPS.length}`}
              </p>
              <div className="mt-2 h-1.5 rounded-full bg-lining-deep overflow-hidden" aria-hidden="true">
                <div className="h-full bg-shell rounded-full transition-[width] duration-300" style={{ width: `${((stepIndex + 1) / STEPS.length) * 100}%` }} />
              </div>
            </div>
          )}

          <div ref={panelRef} tabIndex={-1} className="outline-none scroll-mt-24">
            {step === 'intro' && (
              <div>
                <h2 className="stamp text-[1.375rem] sm:text-[1.625rem] text-shell">
                  {isEn ? 'First, your face shape' : 'Önce yüz şekliniz'}
                </h2>
                <p className="mt-3 text-lg text-ink-soft max-w-[56ch]">
                  {isEn
                    ? 'Pick it from the drawings, or let the camera estimate it. The camera analysis runs in your browser; your image is not sent anywhere.'
                    : 'Çizimlerden kendiniz seçebilir ya da kameranın tahmin etmesine izin verebilirsiniz. Kamera analizi tarayıcınızda yapılır; görüntünüz hiçbir yere gönderilmez.'}
                </p>
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <button type="button" onClick={() => dispatch({ type: 'go', step: 'face' })} className="insert text-left p-5 flex gap-4 items-start hover:shadow-[0_0_0_2px_#0F3B2C] transition-shadow focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-brass/45">
                    <Hand className="w-7 h-7 shrink-0 text-shell" aria-hidden="true" />
                    <span>
                      <span className="block font-bold text-[1.0625rem] text-ink">{isEn ? "I'll choose myself" : 'Kendim seçeyim'}</span>
                      <span className="block mt-1 text-ink-soft">{isEn ? 'Six drawings, pick the closest.' : 'Altı çizim; size en yakın olanı seçin.'}</span>
                    </span>
                  </button>
                  <button type="button" onClick={() => dispatch({ type: 'go', step: 'camera' })} className="insert text-left p-5 flex gap-4 items-start hover:shadow-[0_0_0_2px_#0F3B2C] transition-shadow focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-brass/45">
                    <Camera className="w-7 h-7 shrink-0 text-shell" aria-hidden="true" />
                    <span>
                      <span className="block font-bold text-[1.0625rem] text-ink">{isEn ? 'Find it with the camera' : 'Kamerayla bulalım'}</span>
                      <span className="block mt-1 text-ink-soft">{isEn ? 'An estimate in a few seconds. You can still change it.' : 'Birkaç saniyede bir tahmin. Sonra değiştirebilirsiniz.'}</span>
                    </span>
                  </button>
                </div>
              </div>
            )}

            {step === 'camera' && (
              <Suspense fallback={<p className="text-ink-soft">{isEn ? 'Loading…' : 'Yükleniyor…'}</p>}>
                <FaceCamera
                  isEn={isEn}
                  onResult={({ shape, alt }) => dispatch({ type: 'camera', shape, alt })}
                  onCancel={() => dispatch({ type: 'go', step: 'face' })}
                />
              </Suspense>
            )}

            {step === 'face' && (
              <OptionCards
                name="face"
                legend={isEn ? 'Which shape is closest to your face?' : 'Yüzünüze en yakın şekil hangisi?'}
                hint={
                  state.fromCamera
                    ? isEn
                      ? 'The camera made an estimate and selected it. If another drawing looks closer, choose that one.'
                      : 'Kamera bir tahmin yaptı ve seçti. Başka bir çizim size daha yakın görünüyorsa onu seçin.'
                    : isEn
                    ? 'Look at the widest parts of your face: forehead, cheekbones, jaw.'
                    : 'Yüzünüzün en geniş yerlerine bakın: alın, elmacık kemikleri, çene.'
                }
                options={faceOptions}
                value={answers.face}
                onChange={(value) => dispatch({ type: 'answer', id: 'face', value })}
              />
            )}

            {question && (
              <OptionCards
                name={question.id}
                legend={tx(question, 'title')}
                options={question.options.map((o) => ({ value: o.value, label: tx(o, 'label') }))}
                value={answers[question.id]}
                onChange={(value) => dispatch({ type: 'answer', id: question.id, value })}
              />
            )}

            {stepIndex >= 0 && (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                <button type="button" onClick={() => dispatch({ type: 'back' })} className="inline-flex items-center gap-2 min-h-[2.75rem] px-2 link">
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  {isEn ? 'Back' : 'Geri'}
                </button>
                <button type="button" onClick={() => dispatch({ type: 'next' })} className="btn btn-shell" disabled={!answers[step]}>
                  {stepIndex === STEPS.length - 1 ? (isEn ? 'See my result' : 'Sonucu göster') : isEn ? 'Next' : 'Devam'}
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            )}

            {step === 'result' && (
              <QuizResult
                answers={answers}
                fromCamera={state.fromCamera}
                alt={state.alt}
                isEn={isEn}
                onRestart={() => dispatch({ type: 'restart' })}
              />
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default FrameQuizPage;
