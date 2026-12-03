import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import SeeAllLink from './SeeAllLink';
import { useLanguage } from '../context/LanguageContext';

const importAll = (r) => {
  const images = {};
  r.keys().forEach((item) => {
    images[item.replace('./', '')] = r(item);
  });
  return images;
};

const galleryImages = importAll(require.context('../assets/Gallery', false, /\.(png|jpe?g)$/));

const galleryItems = Object.entries(galleryImages).map(([, src], i) => ({
  id: i + 1,
  src,
}));

const Lightbox = ({ item, alt, closeLabel, onClose }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      // Only one focusable control: keep focus on it.
      if (e.key === 'Tab') {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 inline-flex h-12 w-12 items-center justify-center rounded-full text-white hover:bg-white/10"
        aria-label={closeLabel}
      >
        <X className="w-7 h-7" aria-hidden="true" />
      </button>
      <img
        src={item.src}
        alt={alt}
        className="max-w-full max-h-[90vh] object-contain rounded-lg"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
};

/**
 * Collection highlights. The visitor chooses the image; nothing moves on its own.
 */
const GalleryGrid = ({ limit, showTitle = true }) => {
  const { t, isEn } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const items = limit ? galleryItems.slice(0, limit) : galleryItems;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  if (items.length === 0) return null;

  const altFor = (index) =>
    isEn ? `Brand campaign image ${index + 1}` : `Marka kampanya görseli ${index + 1}`;
  const currentItem = items[currentIndex];

  return (
    <section className={showTitle ? 'py-16 bg-white' : ''} id="magaza">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showTitle && (
          <>
            <h2 className="text-3xl font-bold text-center text-emerald-800 mb-4">
              {t('section.gallery')}
            </h2>
            <p className="text-center text-gray-700 mb-10 max-w-2xl mx-auto">
              {t('store.desc')}
            </p>
          </>
        )}

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="relative block w-full aspect-[16/10] md:aspect-[21/9] rounded-2xl overflow-hidden bg-emerald-950 shadow-lg focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          aria-label={isEn ? `Enlarge: ${altFor(currentIndex)}` : `Büyüt: ${altFor(currentIndex)}`}
        >
          <motion.img
            key={currentItem.id}
            src={currentItem.src}
            alt={altFor(currentIndex)}
            initial={prefersReducedMotion ? false : { opacity: 0.4 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </button>

        {items.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-3" role="group" aria-label={t('section.gallery')}>
            {items.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={isEn ? `Show image ${index + 1}` : `${index + 1}. görseli göster`}
                aria-pressed={index === currentIndex}
                className={`w-24 h-16 rounded-lg overflow-hidden border-2 transition-[border-color,opacity] ${
                  index === currentIndex ? 'border-emerald-700' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={item.src} alt="" className="w-full h-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        )}

        {limit && <SeeAllLink to="/magazamiz">{t('cta.allCollections')}</SeeAllLink>}
      </div>

      {lightboxOpen && (
        <Lightbox
          item={currentItem}
          alt={altFor(currentIndex)}
          closeLabel={isEn ? 'Close' : 'Kapat'}
          onClose={closeLightbox}
        />
      )}
    </section>
  );
};

export default GalleryGrid;
