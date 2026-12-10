import { useRef, useState, type MouseEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { STORY_CLOUDS, type StoryCloudItem } from '../data/portfolioContent';

interface CloudNodeProps {
  cloud: StoryCloudItem;
  isActive: boolean;
  onSelect: () => void;
  mouseX: ReturnType<typeof useSpring>;
  mouseY: ReturnType<typeof useSpring>;
  prefersReducedMotion: boolean | null;
}

function CloudNode({
  cloud,
  isActive,
  onSelect,
  mouseX,
  mouseY,
  prefersReducedMotion,
}: CloudNodeProps) {
  const parallaxX = useTransform(mouseX, [-1, 1], [-12 * cloud.depth, 12 * cloud.depth]);
  const parallaxY = useTransform(mouseY, [-1, 1], [-9 * cloud.depth, 9 * cloud.depth]);

  return (
    <motion.div
      style={
        prefersReducedMotion
          ? undefined
          : {
              x: parallaxX,
              y: parallaxY,
            }
      }
      className={`flex justify-center ${cloud.offsetClass}`}
    >
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [0, cloud.floatY, 0],
                x: [0, cloud.floatX, 0],
                rotate: [-0.8, 0.9, -0.8],
              }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: cloud.floatDuration,
                delay: cloud.floatDelay,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
        whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -6 }}
        whileTap={{ scale: 0.96 }}
        className="w-full max-w-[235px]"
      >
        <button
          type="button"
          onClick={onSelect}
          aria-pressed={isActive}
          aria-label={`Read story about ${cloud.label}`}
          className="group relative w-full aspect-[260/142] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F5F1EA]"
        >
          {/* Crisp organic cloud silhouette SVG */}
          <svg
            viewBox="0 0 260 142"
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full transition-all duration-300 ${
              isActive
                ? 'drop-shadow-[0_18px_28px_rgba(28,27,25,0.22)] dark:drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)]'
                : 'drop-shadow-[0_10px_20px_rgba(28,27,25,0.08)] dark:drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)] group-hover:drop-shadow-[0_16px_26px_rgba(28,27,25,0.14)]'
            }`}
          >
            <path
              d="M 38 124 L 222 124 C 243 124, 254 108, 250 91 C 246 76, 233 66, 218 68 C 215 43, 195 25, 170 28 C 161 29, 153 34, 148 40 C 138 15, 106 11, 87 28 C 79 35, 74 45, 73 55 C 53 50, 34 61, 29 79 C 17 83, 12 95, 16 107 C 19 117, 28 124, 38 124 Z"
              className={`transition-colors duration-300 ${
                isActive
                  ? 'fill-[#1C1B19] dark:fill-[#F5F1EA] stroke-[#1C1B19] dark:stroke-[#F5F1EA]'
                  : 'fill-[#FFFDF9] dark:fill-[#1A1816] stroke-[#1C1B19]/15 dark:stroke-[#F5F1EA]/18 group-hover:fill-[#F1ECE2] dark:group-hover:fill-[#24211D] group-hover:stroke-[#1C1B19]/35 dark:group-hover:stroke-[#F5F1EA]/35'
              }`}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>

          {/* Cloud Content */}
          <span className="relative z-10 flex flex-col items-center justify-center text-center px-7 pt-7 pb-3">
            <span
              className={`text-[10px] tracking-[0.16em] uppercase tabular-nums mb-0.5 transition-colors duration-300 ${
                isActive
                  ? 'text-[#D6CFC5] dark:text-[#57534E]'
                  : 'text-[#6B655E] dark:text-[#9E968A]'
              }`}
            >
              {cloud.number}
            </span>
            <span
              className={`font-serif-editorial text-lg sm:text-xl font-medium leading-tight transition-colors duration-300 ${
                isActive
                  ? 'text-[#FAF8F4] dark:text-[#121110]'
                  : 'text-[#1C1B19] dark:text-[#F5F1EA]'
              }`}
            >
              {cloud.label}
            </span>
          </span>
        </button>
      </motion.div>
    </motion.div>
  );
}

export function FloatingCloudsSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 75, damping: 18, mass: 0.6 });
  const mouseY = useSpring(rawMouseY, { stiffness: 75, damping: 18, mass: 0.6 });

  const activeCloud = STORY_CLOUDS[activeIndex];

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawMouseX.set(nx);
    rawMouseY.set(ny);
  };

  const handleMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + STORY_CLOUDS.length) % STORY_CLOUDS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % STORY_CLOUDS.length);
  };

  return (
    <section
      id="story"
      className="relative z-10 border-t border-[#1C1B19]/10 dark:border-[#F5F1EA]/12 bg-[#FAF8F4]/90 dark:bg-[#121110]/90 py-14 sm:py-18 lg:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.18em] uppercase text-[#57534E] dark:text-[#B8B0A4] font-medium mb-2">
              In Little Thoughts
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] tracking-tight text-[#1C1B19] dark:text-[#F5F1EA] headline-balance">
              Get to Know Me, One Cloud at a Time
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#B8B0A4]">
            Click or tap any floating cloud to read my story behind it
          </p>
        </motion.div>

        {/* Interactive Floating Clouds Field */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-5 sm:gap-x-6 sm:gap-y-7 py-4 sm:py-6"
        >
          {STORY_CLOUDS.map((cloud, idx) => (
            <CloudNode
              key={cloud.id}
              cloud={cloud}
              isActive={idx === activeIndex}
              onSelect={() => setActiveIndex(idx)}
              mouseX={mouseX}
              mouseY={mouseY}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        {/* Active Cloud Story Reader */}
        <div className="mt-6 sm:mt-8 max-w-3xl mx-auto">
          <div className="bg-[#FFFDF9] dark:bg-[#1A1816] border border-[#1C1B19]/12 dark:border-[#F5F1EA]/14 p-6 sm:p-8 shadow-[0_18px_40px_-26px_rgba(28,27,25,0.2)] dark:shadow-[0_18px_40px_-26px_rgba(0,0,0,0.6)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCloud.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center justify-between gap-4 mb-3">
                  <div className="flex items-center gap-2 text-xs text-[#6B655E] dark:text-[#9E968A] tabular-nums">
                    <span>{activeCloud.number} / 0{STORY_CLOUDS.length}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeCloud.category}</span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={handlePrev}
                      aria-label="Previous cloud story"
                      className="w-10 h-10 inline-flex items-center justify-center border border-[#1C1B19]/18 dark:border-[#F5F1EA]/20 text-[#1C1B19] dark:text-[#F5F1EA] hover:bg-[#F1ECE2] dark:hover:bg-[#26231F] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={handleNext}
                      aria-label="Next cloud story"
                      className="w-10 h-10 inline-flex items-center justify-center border border-[#1C1B19]/18 dark:border-[#F5F1EA]/20 text-[#1C1B19] dark:text-[#F5F1EA] hover:bg-[#F1ECE2] dark:hover:bg-[#26231F] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>

                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-medium text-[#1C1B19] dark:text-[#F5F1EA] leading-snug mb-2.5 headline-balance">
                  {activeCloud.headline}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#57534E] dark:text-[#B8B0A4]">
                  {activeCloud.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
