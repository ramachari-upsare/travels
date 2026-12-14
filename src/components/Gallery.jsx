import { useEffect, useCallback, useRef, useState } from 'react';

/**
 * Gallery modal — full-screen overlay with reliable arrows, keyboard nav,
 * touch swipe, dot indicators, and Esc to close.
 */
export default function Gallery({ photos, startIndex = 0, onClose }) {
  const [idx, setIdx] = useState(startIndex);
  const touchRef = useRef(null);

  useEffect(() => {
    setIdx(startIndex);
  }, [photos, startIndex]);

  const prev = useCallback(() => {
    setIdx((i) => (i - 1 + photos.length) % photos.length);
  }, [photos.length]);

  const next = useCallback(() => {
    setIdx((i) => (i + 1) % photos.length);
  }, [photos.length]);

  /* keyboard */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, prev, next]);

  /* swipe */
  const onTouchStart = (e) => {
    touchRef.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchRef.current === null) return;
    const diff = touchRef.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      diff > 0 ? next() : prev();
    }
    touchRef.current = null;
  };

  const photo = photos[idx] || photos[0];
  const multi = photos.length > 1;

  return (
    <div
      className="gallery-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery"
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="gallery-overlay__inner" onClick={(e) => e.stopPropagation()}>
        <div className="gallery-overlay__stage">
          <img
            key={photo.webp}
            src={photo.webp}
            alt={photo.alt}
            className="gallery-overlay__img"
            draggable="false"
          />

          {multi && (
            <button
              type="button"
              className="gallery-overlay__arrow gallery-overlay__arrow--prev"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous photo"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
          )}

          {multi && (
            <button
              type="button"
              className="gallery-overlay__arrow gallery-overlay__arrow--next"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next photo"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          )}
        </div>

        {multi && (
          <div className="gallery-overlay__footer">
            <p className="gallery-overlay__counter">
              {idx + 1} / {photos.length}
            </p>
            <div className="gallery-overlay__dots" role="tablist" aria-label="Select photo">
              {photos.map((item, i) => (
                <button
                  key={item.webp}
                  type="button"
                  role="tab"
                  aria-selected={i === idx}
                  aria-label={`Photo ${i + 1}`}
                  className={`gallery-overlay__dot${i === idx ? ' gallery-overlay__dot--active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIdx(i);
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        className="gallery-overlay__close"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close gallery"
      >
        ✕
      </button>
    </div>
  );
}
