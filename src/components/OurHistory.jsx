import { useEffect, useState } from "react";

import { useReveal } from "../hooks/useReveal";
import faxada from "../assets/historia/faxada.png";
import interior from "../assets/historia/interior.png";
import interior2 from "../assets/historia/interior2.png";
import atendimento from "../assets/historia/atendimento.jpg";
import acolhimento from "../assets/historia/acolhimento.jpg";
import userIcon from "../assets/historia/user.png";
import calendarIcon from "../assets/historia/calendar.png";
import starIcon from "../assets/historia/star.png";

// Fotos do carrossel: basta colocar a imagem em src/assets/carrossel/
// (jpg, jpeg, png ou webp). A ordem segue o nome do arquivo (carr2, carr3, carr10...).
const carouselFiles = import.meta.glob("../assets/carrossel/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  import: "default",
});

// Opcional: enquadramento do object-cover por arquivo (padrão "50% 45%")
const positions = {
  "carr3.jpeg": "30% 45%",
};

const slides = Object.entries(carouselFiles)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, src]) => {
    const name = path.split("/").pop();
    return { src, position: positions[name] ?? "50% 45%" };
  });

const stats = [
  { icon: userIcon, value: "5000+", label: "Sorrisos transformados" },
  { icon: calendarIcon, value: "11", label: "Anos de experiência" },
  { icon: starIcon, value: "100%", label: "Comprometidos com você" },
];

function OurHistory() {
  const [current, setCurrent] = useState(0);
  const reveal = useReveal();

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="historia"
      ref={reveal.ref}
      className={`relative z-10 -mt-[24px] rounded-t-[24px] bg-[#DCE8EA] px-4 pb-10 pt-8 shadow-[0_-5px_20px_0_rgba(0,0,0,0.25)] md:px-[48px] lg:px-[64px] lg:pb-[72px] lg:pt-[64px] ${reveal.className}`}
    >
      <div className="lg:mx-auto lg:max-w-[1200px]">
      <p className="font-['IBM_Plex_Sans'] text-[13px] font-semibold text-[#066165] lg:text-[16px]">
        Nossa História
      </p>

      <div className="mt-[4px] h-[2px] w-[36px] bg-[#066165] lg:w-[48px]" />

      <h2
        className="
          mt-[10px]
          font-['IBM_Plex_Serif']
          text-[20px]
          font-normal
          leading-[26px]
          text-[#1E2D30]
          lg:text-[36px]
          lg:leading-[44px]
        "
      >
        Feita de propósito, cuidado e{" "}
        <span className="text-[#127C82]">transformação.</span>
      </h2>

      <div className="mt-[16px] grid grid-cols-[1.1fr_1fr] items-stretch gap-[14px] lg:mt-[32px] lg:gap-[48px]">
        <div className="flex flex-col gap-[12px] lg:gap-[20px]">
          <p
            className="
              font-['IBM_Plex_Sans']
              text-[11px]
              leading-[15px]
              text-[#3E4E68]
              lg:text-[16px]
              lg:leading-[25px]
            "
          >
            A Lira Odontologia é uma clínica moderna localizada em João Pessoa (PB), especializada em implantes dentários, próteses fixas e prótese protocolo. 
          </p>

          <p
            className="
              font-['IBM_Plex_Sans']
              text-[11px]
              leading-[15px]
              text-[#3E4E68]
              lg:text-[16px]
              lg:leading-[25px]
            "
          >
            Com mais de 11 anos de experiência, a Dra. Andreia Lira, nossa especialista e fundadora da clínica e sua equipe de especialistas unem tecnologia, precisão e cuidado humano para transformar sorrisos e devolver autoestima aos pacientes. 
          </p>

          <p
            className="
              font-['IBM_Plex_Sans']
              text-[11px]
              leading-[15px]
              text-[#3E4E68]
              lg:text-[16px]
              lg:leading-[25px]
            "
          >
            
Trabalhamos também com tratamento de canal, restauração, limpeza, tratamento periodontal, aparelho odontológico. Tudo em um só lugar.
          </p>
        </div>

        <div className="relative -mr-4 h-full min-h-[340px] w-[calc(100%+16px)] overflow-hidden rounded-l-[12px] md:mr-0 md:min-h-[420px] md:w-full md:rounded-[16px] lg:min-h-[520px]">
          {slides.map(({ src, position }, i) => (
            <img
              key={src}
              src={src}
              alt=""
              style={{ objectPosition: position }}
              className={`
                absolute inset-0 h-full w-full object-cover
                transition-opacity duration-700
                ${i === current ? "opacity-100" : "opacity-0"}
              `}
            />
          ))}

          <div className="absolute bottom-[8px] left-1/2 flex -translate-x-1/2 gap-[4px]">
            {slides.map((_, i) => (
              <span
                key={i}
                className={`h-[5px] w-[5px] rounded-full ${
                  i === current ? "bg-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div
        className="
          mt-[20px]
          flex
          items-center
          justify-between
          rounded-[16px]
          bg-white
          px-[8px]
          py-[16px]
          shadow-[0_2px_10px_rgba(0,0,0,0.08)]
          lg:mt-[40px]
          lg:rounded-[20px]
          lg:px-[24px]
          lg:py-[32px]
        "
      >
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`
              flex
              flex-1
              flex-col
              items-center
              text-center
              ${i !== stats.length - 1 ? "border-r border-[#DCE8EA]" : ""}
            `}
          >
            <img
              src={stat.icon}
              alt=""
              className="h-[36px] w-[36px] object-contain lg:h-[52px] lg:w-[52px]"
            />

            <p
              className="
                mt-[6px]
                font-['IBM_Plex_Serif']
                text-[15px]
                font-semibold
                text-[#066165]
                lg:mt-[14px]
                lg:text-[24px]
              "
            >
              {stat.value}
            </p>

            <p
              className="
                mt-[2px]
                font-['IBM_Plex_Sans']
                text-[9px]
                leading-[11px]
                text-[#3E4E68]
                lg:mt-[6px]
                lg:text-[13px]
                lg:leading-[17px]
              "
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}

export default OurHistory;
