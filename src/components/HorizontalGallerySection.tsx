import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { HORIZONTAL_GALLERY_ITEMS, type GalleryItem } from '../data/portfolioContent';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

export function HorizontalGallerySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!section || !stage || !track) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getScrollDistance = () => {
        const overflow = track.scrollWidth - stage.clientWidth;
        return Math.max(overflow, 0);
      };

      const cards = gsap.utils.toArray<HTMLElement>('.gallery-plate-card', track);
      const images = gsap.utils.toArray<HTMLElement>('.gallery-plate-img', track);

      const horizontalTween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: stage,
          start: 'top 64px',
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          end: () => `+=${Math.max(getScrollDistance(), 650)}`,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const nextIdx = Math.min(
              HORIZONTAL_GALLERY_ITEMS.length - 1,
              Math.max(0, Math.round(self.progress * (HORIZONTAL_GALLERY_ITEMS.length - 1)))
            );
            setActiveIndex(nextIdx);
          },
        },
      });

      cards.forEach((card, i) => {
        if (i > 0) {
          gsap.fromTo(
            card,
            { opacity: 0.72, scale: 0.95 },
            {
              opacity: 1,
              scale: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                containerAnimation: horizontalTween,
                start: 'left 96%',
                end: 'left 55%',
                scrub: true,
              },
            }
          );
        }

        const imgEl = images[i];
        if (imgEl) {
          gsap.fromTo(
            imgEl,
            { scale: 1.07 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: horizontalTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        }
      });

      const refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 250);

      return () => {
        window.clearTimeout(refreshTimer);
        horizontalTween.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  // Track mobile/tablet active card index on horizontal scroll
  useEffect(() => {
    const container = mobileScrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const card = container.querySelector<HTMLElement>('article');
      if (!card) return;
      const step = card.offsetWidth + 20;
      const idx = Math.round(container.scrollLeft / step);
      setMobileActiveIndex(
        Math.min(HORIZONTAL_GALLERY_ITEMS.length - 1, Math.max(0, idx))
      );
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightboxItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = HORIZONTAL_GALLERY_ITEMS.findIndex((i) => i.id === lightboxItem.id);
        const next = HORIZONTAL_GALLERY_ITEMS[(idx + 1) % HORIZONTAL_GALLERY_ITEMS.length];
        setLightboxItem(next);
      } else if (e.key === 'ArrowLeft') {
        const idx = HORIZONTAL_GALLERY_ITEMS.findIndex((i) => i.id === lightboxItem.id);
        const prev =
          HORIZONTAL_GALLERY_ITEMS[
            (idx - 1 + HORIZONTAL_GALLERY_ITEMS.length) % HORIZONTAL_GALLERY_ITEMS.length
          ];
        setLightboxItem(prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem]);

  const scrollMobileTrack = (direction: 'prev' | 'next') => {
    const container = mobileScrollRef.current;
    if (!container) return;
    const card = container.querySelector<HTMLElement>('article');
    const step = card ? card.offsetWidth + 20 : container.clientWidth * 0.82;
    container.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative z-10 border-t border-[#1C1B19]/10 dark:border-[#F5F1EA]/12 bg-[#FAF8F4] dark:bg-[#121110]"
    >
      {/* Desktop Pinned Horizontal Scroll Experience (starts cleanly below 64px sticky header) */}
      <div
        ref={stageRef}
        className="hidden lg:flex flex-col justify-between h-[calc(100vh-4rem)] py-8 xl:py-10 overflow-hidden"
      >
        <div className="max-w-7xl w-full mx-auto px-10 flex items-end justify-between gap-8 shrink-0">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#57534E] dark:text-[#B8B0A4] font-medium mb-1.5">
              Visual Anthology
            </p>
            <h2 className="font-serif-editorial text-4xl xl:text-5xl font-medium tracking-tight text-[#1C1B19] dark:text-[#F5F1EA]">
              Moments, Craft &amp; Presence
            </h2>
          </div>

          <div className="text-right max-w-sm">
            <p className="text-sm text-[#57534E] dark:text-[#B8B0A4] leading-relaxed">
              Scroll to move horizontally across Eifa’s portrait, classroom moments, and study frames.
            </p>
          </div>
        </div>

        {/* Horizontal Moving Track — uniform plate baseline */}
        <div className="my-auto py-4 w-full overflow-visible">
          <div
            ref={trackRef}
            className="flex items-start gap-10 xl:gap-12 pl-10 pr-[16vw] will-change-transform"
          >
            {HORIZONTAL_GALLERY_ITEMS.map((item) => (
              <article
                key={item.id}
                className="gallery-plate-card shrink-0 w-[390px] xl:w-[440px] flex flex-col group"
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Inspect ${item.title} in full view`}
                  className="relative block text-left bg-[#FFFDF9] dark:bg-[#1A1816] p-3 border border-[#1C1B19]/10 dark:border-[#F5F1EA]/12 transition-colors duration-300 group-hover:border-[#1C1B19]/35 dark:group-hover:border-[#F5F1EA]/35 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F5F1EA]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE2D6] dark:bg-[#26231F] relative">
                    <SafeImage
                      src={item.src}
                      alt={item.alt}
                      loading="eager"
                      fallbackTitle={item.title}
                      className={`gallery-plate-img w-full h-full object-cover ${
                        item.objectPositionClass || 'object-center'
                      }`}
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-10 h-10 bg-[#FAF8F4]/92 dark:bg-[#121110]/92 text-[#1C1B19] dark:text-[#F5F1EA] opacity-0 group-hover:opacity-100 transition-opacity duration-200 border border-[#1C1B19]/15 dark:border-[#F5F1EA]/20">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                </button>

                <div className="pt-4 px-1">
                  <div className="flex items-center gap-2 text-xs text-[#6B655E] dark:text-[#9E968A] tabular-nums mb-1">
                    <span>{item.indexLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </div>
                  <h3 className="font-serif-editorial text-2xl font-medium text-[#1C1B19] dark:text-[#F5F1EA] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#57534E] dark:text-[#B8B0A4] leading-relaxed line-clamp-2">
                    {item.caption}
                  </p>
                  {item.placeholderNote && (
                    <p className="mt-1 text-xs text-[#6B655E] dark:text-[#9E968A] italic">
                      {item.placeholderNote}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom Progress & Plate Counter */}
        <div className="max-w-7xl w-full mx-auto px-10 flex items-center justify-between gap-8 shrink-0">
          <div className="flex items-center gap-3 text-xs text-[#57534E] dark:text-[#B8B0A4] tabular-nums">
            <span className="font-medium text-[#1C1B19] dark:text-[#F5F1EA]">
              0{activeIndex + 1}
            </span>
            <span>/</span>
            <span>0{HORIZONTAL_GALLERY_ITEMS.length}</span>
            <span className="ml-3 text-[#6B655E] dark:text-[#9E968A]">
              {HORIZONTAL_GALLERY_ITEMS[activeIndex]?.title}
            </span>
          </div>

          <div className="flex-1 max-w-md h-px bg-[#1C1B19]/15 dark:bg-[#F5F1EA]/20 relative overflow-hidden">
            <div
              ref={progressBarRef}
              className="absolute inset-y-0 left-0 w-full bg-[#1C1B19] dark:bg-[#F5F1EA] origin-left scale-x-0"
            />
          </div>

          <span className="text-xs text-[#6B655E] dark:text-[#9E968A]">
            Click any frame to view full plate
          </span>
        </div>
      </div>

      {/* Phone & Tablet (< 1024px) Smooth Touch Carousel */}
      <div className="lg:hidden py-16 sm:py-20 px-5 sm:px-6 md:px-10">
        <div className="flex items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#57534E] dark:text-[#B8B0A4] font-medium mb-2">
              Visual Anthology
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-medium text-[#1C1B19] dark:text-[#F5F1EA]">
              Moments &amp; Craft
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => scrollMobileTrack('prev')}
              aria-label="Previous photograph"
              className="w-12 h-12 inline-flex items-center justify-center border border-[#1C1B19]/20 dark:border-[#F5F1EA]/22 bg-[#FFFDF9] dark:bg-[#1A1816] text-[#1C1B19] dark:text-[#F5F1EA] active:bg-[#F1ECE2] dark:active:bg-[#2B2824] cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => scrollMobileTrack('next')}
              aria-label="Next photograph"
              className="w-12 h-12 inline-flex items-center justify-center border border-[#1C1B19]/20 dark:border-[#F5F1EA]/22 bg-[#FFFDF9] dark:bg-[#1A1816] text-[#1C1B19] dark:text-[#F5F1EA] active:bg-[#F1ECE2] dark:active:bg-[#2B2824] cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        <div
          ref={mobileScrollRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4"
        >
          {HORIZONTAL_GALLERY_ITEMS.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="snap-start shrink-0 w-[82vw] sm:w-[60vw] md:w-[46vw] max-w-[400px] flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="block text-left bg-[#FFFDF9] dark:bg-[#1A1816] p-2.5 border border-[#1C1B19]/10 dark:border-[#F5F1EA]/12 cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE2D6] dark:bg-[#26231F] relative">
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    fallbackTitle={item.title}
                    className={`w-full h-full object-cover ${
                      item.objectPositionClass || 'object-center'
                    }`}
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center justify-center w-9 h-9 bg-[#FAF8F4]/90 dark:bg-[#121110]/90 text-[#1C1B19] dark:text-[#F5F1EA] border border-[#1C1B19]/15 dark:border-[#F5F1EA]/20">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </button>
              <div className="pt-3.5">
                <div className="flex items-center gap-2 text-xs text-[#6B655E] dark:text-[#9E968A] tabular-nums mb-1">
                  <span>{item.indexLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.category}</span>
                </div>
                <h3 className="font-serif-editorial text-2xl font-medium text-[#1C1B19] dark:text-[#F5F1EA]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#57534E] dark:text-[#B8B0A4] mt-1">{item.caption}</p>
                {item.placeholderNote && (
                  <p className="text-xs text-[#6B655E] dark:text-[#9E968A] italic mt-1">
                    {item.placeholderNote}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Tablet/Mobile Slide Progress Indicator */}
        <div className="mt-4 flex items-center justify-between gap-4 text-xs text-[#57534E] dark:text-[#B8B0A4] tabular-nums">
          <span>
            0{mobileActiveIndex + 1} / 0{HORIZONTAL_GALLERY_ITEMS.length}
          </span>
          <div className="flex-1 h-px bg-[#1C1B19]/15 dark:bg-[#F5F1EA]/20 relative overflow-hidden">
            <div
              style={{
                transform: `scaleX(${(mobileActiveIndex + 1) / HORIZONTAL_GALLERY_ITEMS.length})`,
              }}
              className="absolute inset-y-0 left-0 w-full bg-[#1C1B19] dark:bg-[#F5F1EA] origin-left transition-transform duration-300"
            />
          </div>
          <span>Swipe or tap</span>
        </div>
      </div>

      {/* Animated Lightbox Viewer */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#121110]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-4xl w-full bg-[#FAF8F4] dark:bg-[#1A1816] border border-[#1C1B19]/15 dark:border-[#F5F1EA]/15 p-4 sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#1C1B19]/10 dark:border-[#F5F1EA]/12">
                <div className="flex items-center gap-2 text-xs text-[#57534E] dark:text-[#B8B0A4] tabular-nums">
                  <span>{lightboxItem.indexLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lightboxItem.category}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close lightbox"
                  className="w-11 h-11 inline-flex items-center justify-center text-[#1C1B19] dark:text-[#F5F1EA] hover:bg-[#F1ECE2] dark:hover:bg-[#26231F] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="my-5 max-h-[60vh] overflow-hidden bg-[#EAE2D6] dark:bg-[#26231F] flex items-center justify-center">
                <SafeImage
                  src={lightboxItem.src}
                  alt={lightboxItem.alt}
                  loading="eager"
                  fallbackTitle={lightboxItem.title}
                  className="max-h-[60vh] w-auto object-contain"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2">
                <div>
                  <h3 className="font-serif-editorial text-2xl sm:text-3xl font-medium text-[#1C1B19] dark:text-[#F5F1EA]">
                    {lightboxItem.title}
                  </h3>
                  <p className="text-sm text-[#57534E] dark:text-[#B8B0A4] mt-1">
                    {lightboxItem.caption}
                  </p>
                  {lightboxItem.placeholderNote && (
                    <p className="text-xs text-[#6B655E] dark:text-[#9E968A] italic mt-1">
                      {lightboxItem.placeholderNote}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = HORIZONTAL_GALLERY_ITEMS.findIndex(
                        (i) => i.id === lightboxItem.id
                      );
                      const prev =
                        HORIZONTAL_GALLERY_ITEMS[
                          (idx - 1 + HORIZONTAL_GALLERY_ITEMS.length) %
                            HORIZONTAL_GALLERY_ITEMS.length
                        ];
                      setLightboxItem(prev);
                    }}
                    aria-label="Previous plate"
                    className="min-h-[44px] px-4 py-2.5 text-xs font-medium border border-[#1C1B19]/20 dark:border-[#F5F1EA]/25 text-[#1C1B19] dark:text-[#F5F1EA] hover:bg-[#F1ECE2] dark:hover:bg-[#26231F] transition-colors cursor-pointer"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = HORIZONTAL_GALLERY_ITEMS.findIndex(
                        (i) => i.id === lightboxItem.id
                      );
                      const next =
                        HORIZONTAL_GALLERY_ITEMS[
                          (idx + 1) % HORIZONTAL_GALLERY_ITEMS.length
                        ];
                      setLightboxItem(next);
                    }}
                    aria-label="Next plate"
                    className="min-h-[44px] px-4 py-2.5 text-xs font-medium border border-[#1C1B19]/20 dark:border-[#F5F1EA]/25 text-[#1C1B19] dark:text-[#F5F1EA] hover:bg-[#F1ECE2] dark:hover:bg-[#26231F] transition-colors cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
