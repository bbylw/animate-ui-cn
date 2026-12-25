import * as React from 'react';
import useEmblaCarousel, { CarouselCounter, CarouselDots } from '@animate-ui/react/primitives/carousel';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  { value: '128', label: 'React primitives', tone: 'paper' },
  { value: '50', label: 'Original primitives', tone: 'ink' },
  { value: '78', label: 'Vue primitives', tone: 'signal' },
  { value: '773', label: 'Animated icons', tone: 'paper' },
];

export default function CarouselDemo() {
  const [visible, setVisible] = React.useState(2.35);

  React.useEffect(() => {
    const query = window.matchMedia('(max-width: 720px)');
    const update = () => setVisible(query.matches ? 1.18 : 2.35);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const [viewportRef, api] = useEmblaCarousel({
    loop: true,
    align: 'center',
    scale: 0.84,
    visible,
  });

  return (
    <div className="carousel-demo" data-slot="carousel">
      <div className="carousel-demo-top">
        <span className="carousel-demo-state">
          <i aria-hidden="true" />
          drag / loop
        </span>
        <div className="carousel-demo-arrows">
          <button type="button" onClick={() => api?.scrollPrev()} aria-label="上一张">
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" onClick={() => api?.scrollNext()} aria-label="下一张">
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="carousel-demo-viewport" ref={viewportRef}>
        <div className="carousel-demo-track">
          {slides.map((slide, index) => (
            <div className="carousel-demo-slide" key={slide.label}>
              <article className={`carousel-slide carousel-slide--${slide.tone}`}>
                <span className="carousel-slide-index">0{index + 1}</span>
                <strong>{slide.value}</strong>
                <span className="carousel-slide-label">{slide.label}</span>
                <span className="carousel-slide-rule" aria-hidden="true" />
              </article>
            </div>
          ))}
        </div>
      </div>

      <div className="carousel-demo-foot">
        <CarouselDots className="carousel-demo-dots" />
        <CarouselCounter
          className="carousel-demo-counter"
          format={(current, count) => (
            <>
              <span>{current}</span>
              <span className="carousel-demo-total"> / {String(count).padStart(2, '0')}</span>
            </>
          )}
        />
      </div>
    </div>
  );
}