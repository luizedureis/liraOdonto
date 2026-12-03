import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Expand, Image as ImageIcon, X } from "lucide-react";

import { useReveal } from "../hooks/useReveal";

// Casos de antes e depois (jpg, jpeg, png ou webp), pareados pelo número no nome.
// A ordem segue o número.
//
// - src/assets/sorrisos/antes8.png + depois8.png
//     Fotos do sorriso, já recortadas do jeito que você quiser. Aparecem no carrossel.
// - src/assets/sorrisos/rosto-inteiro/antes8.png + depois8.png  (opcional)
//     Fotos do rosto inteiro. Se existirem, aparece o botão "Ver rosto completo".
//     Se o caso só tiver as fotos de rosto inteiro, o carrossel usa elas mesmo,
//     centralizando pelo "position" abaixo.
const smileFiles = import.meta.glob("../assets/sorrisos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  import: "default",
});
const fullFaceFiles = import.meta.glob("../assets/sorrisos/rosto-inteiro/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  import: "default",
});

// Opcional: ajustes por número do caso
// - treatment: nome do tratamento (padrão "Implante dentário")
// - position: onde focar a foto no quadro, "horizontal vertical" (padrão "50% 50%").
//   Útil quando a foto não foi recortada. Para ajustar cada foto separadamente,
//   use { before: "50% 60%", after: "50% 80%" }.
const caseOptions = {
  6: { position: "50% 72%" },
  8: { position: { before: "50% 67%", after: "50% 95%" } },
};

function groupByCase(files) {
  const grouped = {};
  for (const [path, src] of Object.entries(files)) {
    const match = path.match(/(antes|depois)(\d+)\.\w+$/i);
    if (!match) continue;
    const [, kind, num] = match;
    grouped[num] ??= {};
    grouped[num][kind.toLowerCase() === "antes" ? "before" : "after"] = src;
  }
  return grouped;
}

const smiles = groupByCase(smileFiles);
const fullFaces = groupByCase(fullFaceFiles);

const testimonials = [...new Set([...Object.keys(smiles), ...Object.keys(fullFaces)])]
  .sort((a, b) => Number(a) - Number(b))
  .map((num) => {
    const face = fullFaces[num]?.before && fullFaces[num]?.after ? fullFaces[num] : null;
    return {
      num,
      beforeImg: smiles[num]?.before ?? face?.before,
      afterImg: smiles[num]?.after ?? face?.after,
      fullBeforeImg: face?.before,
      fullAfterImg: face?.after,
    };
  })
  .filter((c) => c.beforeImg && c.afterImg)
  .map(({ num, ...images }) => ({
    ...images,
    beforePosition: caseOptions[num]?.position?.before ?? caseOptions[num]?.position ?? "50% 50%",
    afterPosition: caseOptions[num]?.position?.after ?? caseOptions[num]?.position ?? "50% 50%",
    fullView: Boolean(images.fullBeforeImg),
    treatment: caseOptions[num]?.treatment ?? "Implante dentário",
    treatmentNote: null,
    quote: null,
    author: null,
  }));

const SWIPE_THRESHOLD = 40;

function PhotoBox({ src, label, direction, delay, position }) {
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
        <img
          src={src}
          alt={label}
          draggable={false}
          style={{ objectPosition: position }}
          className="h-full w-full select-none object-cover"
        />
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

function FullViewModal({ beforeImg, afterImg, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Antes e depois completo"
      onClick={onClose}
      className="case-modal fixed inset-0 z-[100] flex items-center justify-center bg-[#0B2426]/85 p-4 backdrop-blur-sm lg:p-10"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar"
        className="absolute right-3 top-3 flex h-[36px] w-[36px] items-center justify-center rounded-full bg-white/90 text-[#066165] transition hover:bg-white lg:right-6 lg:top-6 lg:h-[44px] lg:w-[44px]"
      >
        <X className="h-[18px] w-[18px] lg:h-[22px] lg:w-[22px]" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="grid w-full max-w-[1100px] grid-cols-2 items-center gap-[8px] lg:gap-[20px]"
      >
        {[
          { src: beforeImg, label: "Antes" },
          { src: afterImg, label: "Depois" },
        ].map(({ src, label }) => (
          // Mostra a foto inteira na proporção original, sem zoom
          <figure key={label} className="relative justify-self-center overflow-hidden rounded-[10px] lg:rounded-[16px]">
            <img
              src={src}
              alt={label}
              className="block h-auto max-h-[85vh] w-auto max-w-full select-none"
              draggable={false}
            />
            <figcaption className="absolute left-[6px] top-[6px] rounded-full bg-white/85 px-[8px] py-[2px] font-['IBM_Plex_Sans'] text-[9px] font-medium uppercase tracking-[0.12em] text-[#066165] lg:left-[14px] lg:top-[14px] lg:px-[14px] lg:py-[5px] lg:text-[12px]">
              {label}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>,
    document.body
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
  const [fullViewOpen, setFullViewOpen] = useState(false);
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

  const active = testimonials[current] ?? testimonials[0];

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
          <PhotoBox src={active.beforeImg} label="Antes" direction={direction} delay={0} position={active.beforePosition} />
          <PhotoBox src={active.afterImg} label="Depois" direction={direction} delay={90} position={active.afterPosition} />
        </div>

        {active.fullView && (
          <div className="mt-[10px] flex justify-center lg:mt-[18px]">
            <button
              type="button"
              onClick={() => setFullViewOpen(true)}
              className="
                inline-flex
                items-center
                gap-[6px]
                rounded-full
                border
                border-[#066165]/30
                px-[12px]
                py-[5px]
                font-['IBM_Plex_Sans']
                text-[11px]
                font-medium
                text-[#066165]
                transition-all
                duration-300
                hover:border-[#066165]
                hover:bg-[#066165]
                hover:text-white
                lg:gap-[8px]
                lg:px-[18px]
                lg:py-[8px]
                lg:text-[14px]
              "
            >
              <Expand className="h-[12px] w-[12px] lg:h-[16px] lg:w-[16px]" />
              Ver rosto completo
            </button>
          </div>
        )}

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

      {fullViewOpen && (
        <FullViewModal
          beforeImg={active.fullBeforeImg}
          afterImg={active.fullAfterImg}
          onClose={() => setFullViewOpen(false)}
        />
      )}
    </section>
  );
}

export default Testimonials;
