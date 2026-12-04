import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// Where the eyewear sits in each campaign image, so the tall capsule crop centres
// on the glasses. Images whose wordmark spans the frame are zoomed from the top so
// the lettering falls outside the capsule instead of being cut into fragments.
const FOCUS = {
  '1.webp': { pos: '46% 35%' },
  '2.webp': { pos: '27% 35%' },
  '3.webp': { pos: '49% 40%' },
  '5.webp': { pos: '66% 30%' },
  '6.webp': { pos: '52% 10%', zoom: 1.8 },
  '7.webp': { pos: '62% 10%', zoom: 1.8 },
  '8.webp': { pos: '38% 40%' },
  '9.webp': { pos: '40% 35%' },
};
const gallery = require.context('../assets/Gallery', false, /\.(png|jpe?g|webp)$/);
const galleryItems = gallery
  .keys()
  .sort()
  .map((key) => ({ src: gallery(key), focus: FOCUS[key.replace('./', '')] || { pos: '50% 40%' } }));

const Lightbox = ({ index, count, src, alt, labels, onClose, onStep }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      previouslyFocused?.focus?.();
    };
  }, [onClose, onStep]);

  const ctrl = 'inline-flex h-12 w-12 items-center justify-center rounded-full text-foil bg-shell/80 hover:bg-shell on-shell';

  return (
    <div className="fixed inset-0 z-[60] bg-shell-deep/95 flex items-center justify-center p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={alt}>
      <img src={src} alt={alt} className="max-w-full max-h-[84vh] object-contain rounded-[14px]" onClick={(e) => e.stopPropagation()} />
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
        <button type="button" className={ctrl} onClick={() => onStep(-1)} aria-label={labels.prev}>
          <ChevronLeft className="w-6 h-6" aria-hidden="true" />
        </button>
        <span className="text-foil tnum min-w-[4rem] text-center">
          {index + 1} / {count}
        </span>
        <button type="button" className={ctrl} onClick={() => onStep(1)} aria-label={labels.next}>
          <ChevronRight className="w-6 h-6" aria-hidden="true" />
        </button>
      </div>
      <button ref={closeRef} type="button" onClick={onClose} className={`absolute top-4 right-4 ${ctrl}`} aria-label={labels.close}>
        <X className="w-6 h-6" aria-hidden="true" />
      </button>
    </div>
  );
};

/**
 * Brand campaign imagery (supplied by the brands, not photos of the shop),
 * each set in a lens-shaped cavity.
 */
const GalleryGrid = ({ limit, showTitle = true }) => {
  const { t, isEn } = useLanguage();
  const [open, setOpen] = useState(null);
  const items = limit ? galleryItems.slice(0, limit) : galleryItems;
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d) => setOpen((i) => (i + d + items.length) % items.length), [items.length]);

  if (items.length === 0) return null;
  const altFor = (i) => (isEn ? `Brand campaign image ${i + 1}` : `Marka kampanya görseli ${i + 1}`);

  return (
    <section className={showTitle ? 'bg-lining-soft pt-20 lg:pt-28 pb-6' : 'bg-lining-soft py-12 lg:py-16'} aria-labelledby={showTitle ? 'gallery-title' : undefined}>
      <div className="max-w-case mx-auto px-4 sm:px-6 lg:px-10">
        {showTitle && (
          <div className="mb-10 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <h2 id="gallery-title" className="stamp title text-shell lg:col-span-6">
              {t('section.gallery')}
            </h2>
            <div className="lg:col-span-6 lg:justify-self-end flex flex-wrap items-center gap-x-6 gap-y-2">
              <p className="text-ink-soft max-w-[44ch]">{t('store.desc')}</p>
              {limit && (
                <Link to="/magazamiz" className="inline-flex items-center gap-2 min-h-[2.75rem] link">
                  {t('cta.allCollections')}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        )}

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {items.map(({ src, focus }, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="cavity group block w-full aspect-[3/5]"
                aria-label={isEn ? `Enlarge: ${altFor(i)}` : `Büyüt: ${altFor(i)}`}
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{
                    objectPosition: focus.pos,
                    ...(focus.zoom ? { transform: `scale(${focus.zoom})`, transformOrigin: focus.pos } : {}),
                  }}
                  className={`absolute inset-0 w-full h-full object-cover ${focus.zoom ? '' : 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]'}`}
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open !== null && (
        <Lightbox
          index={open}
          count={items.length}
          src={items[open].src}
          alt={altFor(open)}
          labels={{ close: isEn ? 'Close' : 'Kapat', prev: isEn ? 'Previous image' : 'Önceki görsel', next: isEn ? 'Next image' : 'Sonraki görsel' }}
          onClose={close}
          onStep={step}
        />
      )}
    </section>
  );
};

export default GalleryGrid;
