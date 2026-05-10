"use client";

import { useEffect, useRef } from "react";

type LessonCard = {
  title: string;
  items: string[];
};

const lessonCards: LessonCard[] = [
  {
    title: "Week 1 - Starter lessons",
    items: [
      "Step-by-step intro to bitcoin and crypto",
      "How to buy bitcoin & other crypto",
      "Sending, receiving & storing your crypto",
      "Weekly live sessions on Saturdays\n— ask experts anything",
    ],
  },
  {
    title: "Week 2 - Intermediate Lessons",
    items: [
      "Step-by-step intro to bitcoin and crypto",
      "How to buy bitcoin & other crypto",
      "Sending, receiving & storing your crypto",
      "Weekly live sessions on Saturdays\n— ask experts anything",
    ],
  },
  {
    title: "Week 3 - Advanced Lessons",
    items: [
      "Gas fees and blockchain networks",
      "Swaps, bridges, staking",
      "Cryptocurrency tokenomics",
    ],
  },
];

export default function LessonsCarouselSection() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const isHoveringRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let raf = 0;
    let last = performance.now();
    const speed = 42; // slower = smoother

    const tick = (now: number) => {
      const dt = now - last;
      last = now;

      if (isHoveringRef.current) {
        el.scrollLeft += (speed * dt) / 1000;

        const half = el.scrollWidth / 2;
        if (half > 0 && el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }

      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(raf);
  }, []);

  const handleMouseEnter = () => {
    isHoveringRef.current = true;

    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  };

  const handleMouseLeave = () => {
    isHoveringRef.current = false;
  };

  const scrollCards = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;

    el.scrollBy({
      left: direction * 460,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-white py-[58px]">
      <div className="mx-auto max-w-[1500px] px-[28px]">
        <div
          ref={scrollerRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="overflow-hidden"
        >
          <div className="flex w-max gap-[20px]">
            {[...lessonCards, ...lessonCards].map((card, index) => (
              <article
                key={`${card.title}-${index}`}
                className="group h-[423.2px] w-[612.27px] shrink-0 rounded-[15px] bg-[#0F1114] p-[24px] transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_18px_40px_rgba(15,17,20,0.18)] hover:ring-1 hover:ring-white/10"
              >
                <h3 className="text-[33.6px] font-semibold leading-[120%] tracking-[-0.07px] text-white">
                  {card.title}
                </h3>

                <div className="mt-[22px] flex h-[316px] flex-col overflow-hidden rounded-[16.8px] border border-[#FFEBEB] bg-white">
                  {card.items.map((item, itemIndex) => {
                    const isLast = itemIndex === card.items.length - 1;
                    const lines = item.split("\n");

                    return (
                      <div
                        key={`${item}-${itemIndex}`}
                        className={`flex min-h-[76px] items-center gap-[22.4px] px-[15.4px] py-[9.8px] ${
                          !isLast ? "border-b border-[#FFEBEB]" : ""
                        }`}
                      >
                        <img
                          src="/images/b-icon.png"
                          alt=""
                          className="h-[22px] w-[22px] shrink-0"
                        />

                        <p className="text-[21.4px] font-normal leading-[120%] tracking-[0px] text-[#0F1114]">
                          {lines.map((line, lineIndex) => (
                            <span key={lineIndex}>
                              {line}
                              {lineIndex < lines.length - 1 ? <br /> : null}
                            </span>
                          ))}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-[18px] flex justify-end gap-[18px]">
          <button
            type="button"
            onClick={() => scrollCards(-1)}
            className="flex h-[50.4px] w-[72.8px] items-center justify-center rounded-[16px] border border-[#F40009] bg-white transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#FFF4F4] hover:shadow-[0_0_0_4px_rgba(244,0,9,0.12)]"
            aria-label="Scroll left"
          >
            <img
              src="/images/arrow-left.png"
              alt=""
              className="h-[24px] w-[24px] object-contain"
            />
          </button>

          <button
            type="button"
            onClick={() => scrollCards(1)}
            className="flex h-[50.4px] w-[72.8px] items-center justify-center rounded-[11.2px] border border-[#F40009] bg-[#F40009] transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#ff0b14] hover:shadow-[0_0_0_4px_rgba(244,0,9,0.18)]"
            aria-label="Scroll right"
          >
            <img
              src="/images/arrow-right.png"
              alt=""
              className="h-[24px] w-[24px] object-contain"
            />
          </button>
        </div>
      </div>
    </section>
  );
}