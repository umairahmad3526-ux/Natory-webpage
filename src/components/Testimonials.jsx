import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/Testimonials.css';

function getVisibleCount(width) {
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

export default function Testimonials() {
  const { t, isRtl } = useLanguage();
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window !== 'undefined' ? getVisibleCount(window.innerWidth) : 3
  );
  const [currentIndex, setCurrentIndex] = useState(0);

  const items = t.testimonials.items;
  const maxIndex = Math.max(0, items.length - visibleCount);
  const clampedIndex = Math.min(currentIndex, maxIndex);

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount(window.innerWidth));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => {
      const safePrev = Math.min(prev, maxIndex);
      return safePrev <= 0 ? maxIndex : safePrev - 1;
    });
  };

  const handleNext = () => {
    setCurrentIndex((prev) => {
      const safePrev = Math.min(prev, maxIndex);
      return safePrev >= maxIndex ? 0 : safePrev + 1;
    });
  };

  const visibleItems = items.slice(clampedIndex, clampedIndex + visibleCount);
  const totalPages = maxIndex + 1;

  return (
    <section id="reviews" className="testimonials-section">
      <div className="container">
        <div className="section-header-center">
          <h2 className="section-heading">{t.testimonials.heading}</h2>
          <p className="section-subtitle">{t.testimonials.subtitle}</p>
        </div>

        <div className="testimonials-carousel-wrap">
          <button
            type="button"
            className="carousel-arrow"
            onClick={handlePrev}
            aria-label={t.testimonials.prevLabel}
          >
            {isRtl ? (
              <ChevronRight size={18} aria-hidden="true" />
            ) : (
              <ChevronLeft size={18} aria-hidden="true" />
            )}
          </button>

          <div className="testimonials-viewport">
            <div className="testimonials-grid">
              {visibleItems.map((review) => (
                <article key={review.id} className="testimonial-card">
                  <div>
                    <div
                      className="testimonial-stars"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          size={15}
                          fill="currentColor"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="testimonial-quote">&ldquo;{review.quote}&rdquo;</p>
                  </div>

                  <footer className="testimonial-footer">
                    <span className="testimonial-author">{review.author}</span>
                    <span className="testimonial-service">{review.service}</span>
                  </footer>
                </article>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="carousel-arrow"
            onClick={handleNext}
            aria-label={t.testimonials.nextLabel}
          >
            {isRtl ? (
              <ChevronLeft size={18} aria-hidden="true" />
            ) : (
              <ChevronRight size={18} aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="carousel-dots" role="tablist" aria-label={t.testimonials.heading}>
          {Array.from({ length: totalPages }).map((_, pageIdx) => {
            const isActive = pageIdx === clampedIndex;
            return (
              <button
                key={pageIdx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${t.testimonials.dotLabel} ${pageIdx + 1}`}
                className={`carousel-dot ${isActive ? 'is-active' : ''}`}
                onClick={() => setCurrentIndex(pageIdx)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
