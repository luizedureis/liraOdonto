import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";

import { useReveal } from "../hooks/useReveal";
import antes2 from "../assets/sorrisos/antes2.png";
import depois2 from "../assets/sorrisos/depois2.png";
import antes3 from "../assets/sorrisos/antes3.png";
import depois3 from "../assets/sorrisos/depois3.png";
import antes4 from "../assets/sorrisos/antes4.png";
import depois4 from "../assets/sorrisos/depois4.png";

const testimonials = [
  {
    beforeImg: antes2,
    afterImg: depois2,
    treatment: "Implante dentário",
    treatmentNote: null,
    quote: null,
    author: null,
  },
  {
    beforeImg: antes3,
    afterImg: depois3,
    treatment: "Implante dentário",
    treatmentNote: null,
    quote: null,
    author: null,
  },
  {
    beforeImg: antes4,
    afterImg: depois4,
    treatment: "Implante dentário",
    treatmentNote: null,
    quote: null,
    author: null,
  }
];

const SWIPE_THRESHOLD = 40;

function PhotoBox({ src, label, direction, delay }) {
  const style = {
    "--case-anim": direction === "prev" ? "case-in-prev" : "case-in-next",
    "--case-delay": `${delay}ms`,
  };

  return (
    <div
      style={style}
      className="case-slide relative aspect-[2/1] w-full overflow-hidden rounded-[10px] bg-[#DCE8EA] lg:aspect-[16/10] lg:rounded-[16px]"
    >
      {src ? (
        <img src={src} alt={label} draggable={false} className="h-full w-full select-none object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <ImageIcon className="h-[22px] w-[22px] text-[#066165]/40" />
        </div>
      )}

      <span
        className="
          case-label
          absolute
          left-[6px]
          top-[6px]
          rounded-full
          bg-white/85
          px-[8px]
          py-[2px]
          font-['IBM_Plex_Sans']
          text-[9px]
          font-medium
          uppercase
          tracking-[0.12em]
          text-[#066165]
          shadow-[0_1px_6px_rgba(0,0,0,0.08)]
          backdrop-blur-sm
          lg:left-[14px]
          lg:top-[14px]
          lg:px-[14px]
          lg:py-[5px]
          lg:text-[12px]
        "
      >
        {label}
      </span>
    </div>
  );
}

function NavButton({ onClick, label, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="
        group
        flex
        h-[26px]
        w-[26px]
        items-center
        justify-center
        rounded-full
        border
        border-[#066165]
        text-[#066165]
        transition-all
        duration-300
        hover:bg-[#066165]
        hover:text-white
        hover:shadow-[0_4px_14px_rgba(6,97,101,0.3)]
        active:scale-90
        lg:h-[48px]
        lg:w-[48px]
      "
    >
      {children}
    </button>
  );
}

function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState("next");
  const reveal = useReveal();
  const touchStartX = useRef(null);

  // Pré-carrega as fotos para a troca não piscar
  useEffect(() => {
    testimonials.forEach(({ beforeImg, afterImg }) => {
      [beforeImg, afterImg].filter(Boolean).forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    });
  }, []);

  const goTo = (index, dir) => {
    setDirection(dir);
    setCurrent((index + testimonials.length) % testimonials.length);
  };

  const next = () => goTo(current + 1, "next");
  const prev = () => goTo(current - 1, "prev");

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (delta <= -SWIPE_THRESHOLD) next();
    else if (delta >= SWIPE_THRESHOLD) prev();
  };

  const active = testimonials[current];

  return (
    <section
      id="depoimentos"
      ref={reveal.ref}
      className={`bg-[#DCE8EA] px-4 pb-10 pt-8 md:px-[48px] lg:px-[64px] lg:pb-[72px] lg:pt-[64px] ${reveal.className}`}
    >
      <div className="mx-auto mb-[32px] h-px w-[100px] bg-gradient-to-r from-transparent via-[#066165]/40 to-transparent lg:mb-[48px]" />

      <p className="font-['IBM_Plex_Sans'] text-[13px] font-semibold text-[#066165] lg:text-center lg:text-[16px]">
        Sorrisos que inspiram
      </p>

      <h2
        className="
          mt-[8px]
          font-['IBM_Plex_Serif']
          text-[20px]
          font-normal
          leading-[26px]
          text-[#1E2D30]
          lg:text-center
          lg:text-[36px]
          lg:leading-[44px]
        "
      >
        Histórias reais,
        <br />
        <span className="text-[#127C82]">transformações reais.</span>
      </h2>

      <div className="mt-[18px] rounded-[20px] bg-white p-[14px] shadow-[0_2px_14px_rgba(0,0,0,0.10)] lg:mx-auto lg:mt-[48px] lg:max-w-[1080px] lg:rounded-[28px] lg:p-[40px]">
        <div
          key={current}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="grid touch-pan-y grid-cols-2 gap-[10px] lg:gap-[24px]"
        >
          <PhotoBox src={active.beforeImg} label="Antes" direction={direction} delay={0} />
          <PhotoBox src={active.afterImg} label="Depois" direction={direction} delay={90} />
        </div>

        <div className="mt-[14px] flex items-center justify-between lg:mt-[32px]">
          <NavButton onClick={prev} label="Depoimento anterior">
            <ChevronLeft className="h-[14px] w-[14px] transition-transform duration-300 group-hover:-translate-x-[2px] lg:h-[20px] lg:w-[20px]" />
          </NavButton>

          <div className="flex items-center gap-[6px] lg:gap-[10px]">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i, i < current ? "prev" : "next")}
                aria-label={`Ver caso ${i + 1}`}
                aria-current={i === current}
                className={`h-[6px] rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-[8px] ${
                  i === current
                    ? "w-[20px] bg-[#066165] lg:w-[32px]"
                    : "w-[6px] bg-[#066165]/25 hover:bg-[#066165]/50 lg:w-[8px]"
                }`}
              />
            ))}
          </div>

          <NavButton onClick={next} label="Próximo depoimento">
            <ChevronRight className="h-[14px] w-[14px] transition-transform duration-300 group-hover:translate-x-[2px] lg:h-[20px] lg:w-[20px]" />
          </NavButton>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
