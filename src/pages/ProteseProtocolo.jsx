import { useEffect } from "react";
import {
  Apple,
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  Image as ImageIcon,
  Mic,
  Play,
  ShieldCheck,
  Smile,
  Sparkles,
  User,
} from "lucide-react";

import { useReveal } from "../hooks/useReveal";
import proteseProtocolo from "../assets/proteseProtocolo.png";

const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=558321812468&text=" +
  encodeURIComponent("Olá! Vim pelo site e quero saber mais sobre a prótese protocolo.");

// Depoimentos: basta colocar os arquivos nas pastas abaixo.
// - Vídeos (mp4, webm ou mov): src/assets/protocolo/videos/
// - Fotos (jpg, jpeg, png ou webp): src/assets/protocolo/fotos/
// A ordem segue o nome do arquivo. Enquanto a pasta estiver vazia, aparecem espaços reservados.
const byName = ([a], [b]) => a.localeCompare(b, undefined, { numeric: true });

const videos = Object.entries(
  import.meta.glob("../assets/protocolo/videos/*.{mp4,webm,mov,MP4,WEBM,MOV}", {
    eager: true,
    import: "default",
  })
)
  .sort(byName)
  .map(([, src]) => src);

const photos = Object.entries(
  import.meta.glob("../assets/protocolo/fotos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
    eager: true,
    import: "default",
  })
)
  .sort(byName)
  .map(([, src]) => src);

const benefits = [
  {
    icon: Smile,
    title: "Sua autoestima de volta",
    description:
      "Sorria nas fotos, converse de perto e se olhe no espelho com orgulho de novo.",
  },
  {
    icon: Apple,
    title: "Coma o que você gosta",
    description:
      "Carne, maçã, milho, pão francês… mastigue com firmeza, sem medo e sem dor.",
  },
  {
    icon: ShieldCheck,
    title: "Firme como dente de verdade",
    description:
      "Os dentes ficam fixos nos implantes. Nada de dentadura que solta, machuca ou precisa de cola.",
  },
  {
    icon: Mic,
    title: "Fale com segurança",
    description:
      "Converse, ria e dê risada alta sem aquele receio de a prótese se mexer.",
  },
  {
    icon: Sparkles,
    title: "Aparência natural",
    description:
      "Dentes feitos sob medida para o seu rosto, no formato e na cor que combinam com você.",
  },
  {
    icon: Clock,
    title: "Solução para muitos anos",
    description:
      "Com os cuidados certos e as revisões em dia, é um tratamento pensado para durar.",
  },
];

const forWho = [
  "Usa dentadura e ela solta, machuca ou incomoda",
  "Perdeu vários ou todos os dentes de cima ou de baixo",
  "Evita sorrir em fotos ou cobre a boca ao rir",
  "Deixou de comer o que gosta por dificuldade para mastigar",
  "Quer uma solução fixa, que não precise tirar para dormir",
];

const steps = [
  {
    title: "Avaliação",
    description:
      "Uma conversa tranquila para entender o que você deseja, examinar sua boca e fazer os exames de imagem.",
  },
  {
    title: "Planejamento do seu sorriso",
    description:
      "Planejamos cada detalhe com tecnologia digital e mostramos para você como vai ficar, antes de começar.",
  },
  {
    title: "Instalação dos implantes",
    description:
      "Procedimento feito com anestesia e todo o cuidado para o seu conforto. Você é acompanhado de perto em cada fase.",
  },
  {
    title: "Seus dentes fixos",
    description:
      "A prótese é instalada sobre os implantes e você sai com um sorriso completo, firme e natural.",
  },
];

const faq = [
  {
    question: "Dói fazer a prótese protocolo?",
    answer:
      "O procedimento é feito com anestesia, então você não sente dor durante. Depois, é normal um leve incômodo nos primeiros dias, que é controlado com a medicação que indicamos.",
  },
  {
    question: "Quanto tempo leva o tratamento?",
    answer:
      "Depende de cada caso. Na avaliação, a gente explica todas as etapas e o tempo previsto para o seu tratamento, sem surpresas.",
  },
  {
    question: "Vou poder comer de tudo?",
    answer:
      "Sim! Depois do período de adaptação, você volta a mastigar com firmeza e pode aproveitar a maioria dos alimentos com muito mais liberdade que com a dentadura.",
  },
  {
    question: "Preciso tirar a prótese para limpar ou dormir?",
    answer:
      "Não. A prótese protocolo é fixa: você escova normalmente e dorme com ela. A limpeza profissional é feita nas consultas de revisão.",
  },
  {
    question: "Tenho pouco osso. Posso fazer?",
    answer:
      "Em muitos casos, sim. Hoje existem técnicas que permitem fazer o tratamento mesmo com pouco osso. Na avaliação, analisamos seus exames e indicamos o melhor caminho para você.",
  },
  {
    question: "Quanto tempo dura uma prótese protocolo?",
    answer:
      "Com boa higiene e as revisões periódicas em dia, a prótese protocolo é uma solução para muitos anos.",
  },
];

function Reveal({ as: Tag = "div", className = "", children, ...props }) {
  const reveal = useReveal();
  return (
    <Tag ref={reveal.ref} className={`${className} ${reveal.className}`} {...props}>
      {children}
    </Tag>
  );
}

function Divider() {
  return (
    <div className="mx-auto mb-[32px] h-px w-[100px] bg-gradient-to-r from-transparent via-[#066165]/40 to-transparent lg:mb-[48px]" />
  );
}

function Eyebrow({ children, center = false }) {
  return (
    <p
      className={`font-['IBM_Plex_Sans'] text-[13px] font-semibold text-[#066165] lg:text-[16px] ${
        center ? "text-center" : ""
      }`}
    >
      {children}
    </p>
  );
}

function SectionTitle({ children, center = false }) {
  return (
    <h2
      className={`mt-[8px] font-['IBM_Plex_Serif'] text-[22px] font-normal leading-[28px] text-[#1E2D30] lg:text-[36px] lg:leading-[44px] ${
        center ? "text-center" : ""
      }`}
    >
      {children}
    </h2>
  );
}

function CtaButton({ children = "Agende sua avaliação", light = false }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        inline-flex
        items-center
        gap-2
        rounded-[8px]
        px-[16px]
        py-[11px]
        font-['IBM_Plex_Sans']
        text-[14px]
        font-medium
        transition-all
        duration-300
        hover:-translate-y-[1px]
        hover:shadow-[0_6px_18px_rgba(6,97,101,0.3)]
        lg:gap-3
        lg:rounded-[10px]
        lg:px-[22px]
        lg:py-[16px]
        lg:text-[17px]
        ${light ? "bg-white text-[#066165]" : "bg-[#066165] text-white"}
      `}
    >
      <CalendarDays className="h-[16px] w-[16px] shrink-0 lg:h-[22px] lg:w-[22px]" />
      {children}
    </a>
  );
}

function MediaPlaceholder({ kind, className = "" }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-[8px] rounded-[16px] border-2 border-dashed border-[#066165]/25 bg-[#DCE8EA]/60 text-center ${className}`}
    >
      {kind === "video" ? (
        <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white/80 text-[#066165]/60">
          <Play className="ml-[2px] h-[18px] w-[18px]" />
        </span>
      ) : (
        <ImageIcon className="h-[26px] w-[26px] text-[#066165]/40" />
      )}
      <span className="px-3 font-['IBM_Plex_Sans'] text-[11px] font-medium text-[#066165]/60 lg:text-[13px]">
        {kind === "video" ? "Vídeo de depoimento" : "Foto de paciente"}
      </span>
    </div>
  );
}

function ProteseProtocolo() {
  useEffect(() => {
    const previous = document.title;
    document.title = "Prótese Protocolo em João Pessoa | Lira Odontologia";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <main>
      {/* Topo */}
      <section className="relative overflow-hidden bg-[#DCE8EA] px-4 pb-12 pt-10 md:px-[48px] lg:px-[80px] lg:pb-[80px] lg:pt-[72px]">
        <div className="grid items-center gap-[28px] lg:mx-auto lg:max-w-[1200px] lg:grid-cols-[1.1fr_1fr] lg:gap-[56px]">
          <Reveal>
            <Eyebrow>Prótese Protocolo</Eyebrow>
            <h1 className="mt-[8px] font-['IBM_Plex_Serif'] text-[26px] font-normal leading-[32px] tracking-[0.02em] text-[#1E2D30] lg:text-[44px] lg:leading-[52px]">
              Dentes fixos para você voltar a{" "}
              <span className="text-[#127C82]">sorrir sem medo.</span>
            </h1>

            <div className="mt-[14px] h-[1px] w-[100px] bg-white lg:mt-[22px] lg:w-[140px]" />

            <p className="mt-[14px] font-['IBM_Plex_Sans'] text-[14px] leading-[21px] text-[#3E4E68] lg:mt-[22px] lg:text-[19px] lg:leading-[29px]">
              Chega de dentadura que solta, machuca e tira a sua vontade de sorrir. Com a
              prótese protocolo, você tem um sorriso completo, firme e bonito de novo,
              para comer, conversar e viver com confiança.
            </p>

            <div className="mt-[22px] flex flex-wrap items-center gap-x-[18px] gap-y-[12px] lg:mt-[32px]">
              <CtaButton />
              <span className="flex items-center gap-[6px] font-['IBM_Plex_Sans'] text-[12px] text-[#066165] lg:text-[15px]">
                <User className="h-[14px] w-[14px] lg:h-[18px] lg:w-[18px]" />
                Mais de 5000 sorrisos transformados
              </span>
            </div>
          </Reveal>

          <Reveal className="relative">
            <div className="absolute inset-[8%] rounded-full bg-white/70 blur-3xl" />
            <img
              src={proteseProtocolo}
              alt="Prótese protocolo"
              className="relative mx-auto w-full max-w-[520px] object-contain"
            />
          </Reveal>
        </div>
      </section>

      {/* O que é */}
      <section className="relative z-10 -mt-[24px] rounded-t-[24px] bg-white px-4 pb-12 pt-10 shadow-[0_-5px_20px_0_rgba(0,0,0,0.12)] md:px-[48px] lg:px-[80px] lg:pb-[80px] lg:pt-[72px]">
        <Reveal className="lg:mx-auto lg:max-w-[820px] lg:text-center">
          <Eyebrow center>Entenda de um jeito simples</Eyebrow>
          <SectionTitle center>
            O que é a <span className="text-[#127C82]">prótese protocolo?</span>
          </SectionTitle>

          <p className="mt-[16px] font-['IBM_Plex_Sans'] text-[14px] leading-[22px] text-[#3E4E68] lg:mt-[24px] lg:text-[18px] lg:leading-[30px]">
            É uma arcada inteira de dentes novos, fixada sobre implantes. Os implantes
            funcionam como raízes firmes no osso, e a prótese é presa neles. O resultado
            são dentes que{" "}
            <strong className="font-semibold text-[#066165]">não saem da boca</strong>,
            não precisam de cola e não se mexem quando você come ou fala.
          </p>
          <p className="mt-[12px] font-['IBM_Plex_Sans'] text-[14px] leading-[22px] text-[#3E4E68] lg:text-[18px] lg:leading-[30px]">
            É a solução ideal para quem perdeu muitos ou todos os dentes e quer
            deixar a dentadura no passado de vez.
          </p>
        </Reveal>

        {/* Dentadura x Protocolo */}
        <Reveal className="mt-[28px] grid gap-[14px] lg:mx-auto lg:mt-[48px] lg:max-w-[960px] lg:grid-cols-2 lg:gap-[24px]">
          <div className="rounded-[20px] bg-[#F5F5F5] p-[20px] lg:p-[32px]">
            <p className="font-['IBM_Plex_Serif'] text-[18px] text-[#3E4E68] lg:text-[22px]">
              Dentadura comum
            </p>
            <ul className="mt-[12px] space-y-[10px] font-['IBM_Plex_Sans'] text-[13px] leading-[19px] text-[#3E4E68]/80 lg:text-[16px] lg:leading-[23px]">
              <li>• Pode soltar ao comer, falar ou rir</li>
              <li>• Machuca a gengiva e precisa de cola</li>
              <li>• Tira para dormir e para limpar</li>
              <li>• Limita o que você consegue mastigar</li>
            </ul>
          </div>

          <div className="rounded-[20px] bg-[#066165] p-[20px] text-white shadow-[0_8px_24px_rgba(6,97,101,0.25)] lg:p-[32px]">
            <p className="font-['IBM_Plex_Serif'] text-[18px] lg:text-[22px]">Prótese protocolo</p>
            <ul className="mt-[12px] space-y-[10px] font-['IBM_Plex_Sans'] text-[13px] leading-[19px] lg:text-[16px] lg:leading-[23px]">
              {[
                "Fixa nos implantes, não solta",
                "Sem cola e sem feridas na gengiva",
                "Fica na boca: dorme e escova normalmente",
                "Mastigação firme, como dentes naturais",
              ].map((item) => (
                <li key={item} className="flex gap-[8px]">
                  <Check className="mt-[2px] h-[15px] w-[15px] shrink-0 lg:h-[18px] lg:w-[18px]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Benefícios */}
      <section className="bg-[#DCE8EA] px-4 pb-12 pt-10 md:px-[48px] lg:px-[80px] lg:pb-[80px] lg:pt-[72px]">
        <Divider />
        <Reveal>
          <Eyebrow center>Muito além dos dentes</Eyebrow>
          <SectionTitle center>
            O que muda na <span className="text-[#127C82]">sua vida</span>
          </SectionTitle>
        </Reveal>

        <div className="mt-[24px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:mx-auto lg:mt-[48px] lg:max-w-[1200px] lg:grid-cols-3 lg:gap-[24px]">
          {benefits.map(({ icon: Icon, title, description }) => (
            <Reveal
              key={title}
              className="flex gap-[14px] rounded-[20px] bg-white p-[18px] shadow-[0_2px_14px_rgba(0,0,0,0.08)] lg:flex-col lg:gap-[16px] lg:rounded-[28px] lg:p-[28px]"
            >
              <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[#DCE8EA] text-[#066165] lg:h-[56px] lg:w-[56px]">
                <Icon className="h-[22px] w-[22px] lg:h-[26px] lg:w-[26px]" />
              </span>
              <div>
                <h3 className="font-['IBM_Plex_Serif'] text-[17px] font-semibold text-[#066165] lg:text-[21px]">
                  {title}
                </h3>
                <p className="mt-[4px] font-['IBM_Plex_Sans'] text-[13px] leading-[19px] text-[#3E4E68] lg:mt-[8px] lg:text-[15px] lg:leading-[23px]">
                  {description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Para quem é */}
      <section className="bg-white px-4 pb-12 pt-10 md:px-[48px] lg:px-[80px] lg:pb-[80px] lg:pt-[72px]">
        <div className="grid items-center gap-[24px] lg:mx-auto lg:max-w-[1100px] lg:grid-cols-2 lg:gap-[64px]">
          <Reveal>
            <Eyebrow>Para quem é</Eyebrow>
            <SectionTitle>
              A prótese protocolo é para você que{" "}
              <span className="text-[#127C82]">se identifica com isso:</span>
            </SectionTitle>
            <p className="mt-[14px] font-['IBM_Plex_Sans'] text-[14px] leading-[22px] text-[#3E4E68] lg:text-[17px] lg:leading-[27px]">
              Se você marcou pelo menos um item da lista, vale a pena conversar com a gente.
              Na avaliação, mostramos se a prótese protocolo é o melhor caminho para o seu caso.
            </p>
          </Reveal>

          <Reveal as="ul" className="space-y-[10px] lg:space-y-[14px]">
            {forWho.map((item) => (
              <li
                key={item}
                className="flex items-start gap-[12px] rounded-[14px] bg-[#F5F5F5] px-[16px] py-[14px] font-['IBM_Plex_Sans'] text-[14px] leading-[20px] text-[#1E2D30] lg:px-[20px] lg:py-[18px] lg:text-[16px]"
              >
                <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#066165] text-white">
                  <Check className="h-[13px] w-[13px]" />
                </span>
                {item}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Como funciona */}
      <section className="bg-[#DCE8EA] px-4 pb-12 pt-10 md:px-[48px] lg:px-[80px] lg:pb-[80px] lg:pt-[72px]">
        <Divider />
        <Reveal>
          <Eyebrow center>Passo a passo</Eyebrow>
          <SectionTitle center>
            Como é o <span className="text-[#127C82]">tratamento</span>
          </SectionTitle>
          <p className="mx-auto mt-[12px] max-w-[640px] text-center font-['IBM_Plex_Sans'] text-[14px] leading-[22px] text-[#3E4E68] lg:text-[17px] lg:leading-[27px]">
            Você não precisa entender de odontologia. A gente explica tudo e cuida de você
            do primeiro contato até o sorriso pronto.
          </p>
        </Reveal>

        <ol className="mt-[24px] grid gap-[14px] lg:mx-auto lg:mt-[48px] lg:max-w-[1200px] lg:grid-cols-4 lg:gap-[24px]">
          {steps.map(({ title, description }, i) => (
            <Reveal
              as="li"
              key={title}
              className="relative rounded-[20px] bg-white p-[20px] shadow-[0_2px_14px_rgba(0,0,0,0.08)] lg:rounded-[28px] lg:p-[28px]"
            >
              <span className="font-['IBM_Plex_Serif'] text-[34px] leading-none text-[#066165]/25 lg:text-[48px]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-[8px] font-['IBM_Plex_Serif'] text-[18px] font-semibold text-[#066165] lg:mt-[14px] lg:text-[21px]">
                {title}
              </h3>
              <p className="mt-[6px] font-['IBM_Plex_Sans'] text-[13px] leading-[19px] text-[#3E4E68] lg:mt-[10px] lg:text-[15px] lg:leading-[23px]">
                {description}
              </p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Depoimentos */}
      <section className="bg-white px-4 pb-12 pt-10 md:px-[48px] lg:px-[80px] lg:pb-[80px] lg:pt-[72px]">
        <Reveal>
          <Eyebrow center>Quem fez, recomenda</Eyebrow>
          <SectionTitle center>
            Histórias de quem <span className="text-[#127C82]">voltou a sorrir</span>
          </SectionTitle>
        </Reveal>

        <Reveal className="mt-[24px] flex snap-x snap-mandatory gap-[14px] overflow-x-auto pb-[6px] lg:mx-auto lg:mt-[48px] lg:grid lg:max-w-[1100px] lg:grid-cols-3 lg:gap-[24px] lg:overflow-visible">
          {videos.length > 0
            ? videos.map((src) => (
                <video
                  key={src}
                  src={src}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-[9/16] w-[70%] shrink-0 snap-center rounded-[16px] bg-black object-cover sm:w-[45%] lg:w-full"
                />
              ))
            : [1, 2, 3].map((n) => (
                <MediaPlaceholder
                  key={n}
                  kind="video"
                  className="aspect-[9/16] w-[70%] shrink-0 snap-center sm:w-[45%] lg:w-full"
                />
              ))}
        </Reveal>

        <Reveal className="mt-[14px] grid grid-cols-2 gap-[10px] lg:mx-auto lg:mt-[24px] lg:max-w-[1100px] lg:grid-cols-4 lg:gap-[24px]">
          {photos.length > 0
            ? photos.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`Prótese protocolo feita na Lira Odontologia ${i + 1}`}
                  className="aspect-square w-full rounded-[16px] object-cover"
                />
              ))
            : [1, 2, 3, 4].map((n) => (
                <MediaPlaceholder key={n} kind="photo" className="aspect-square w-full" />
              ))}
        </Reveal>
      </section>

      {/* Dúvidas */}
      <section className="bg-[#DCE8EA] px-4 pb-12 pt-10 md:px-[48px] lg:px-[80px] lg:pb-[80px] lg:pt-[72px]">
        <Divider />
        <Reveal>
          <Eyebrow center>Dúvidas frequentes</Eyebrow>
          <SectionTitle center>
            Tudo o que você <span className="text-[#127C82]">quer saber</span>
          </SectionTitle>
        </Reveal>

        <Reveal className="mt-[24px] space-y-[10px] lg:mx-auto lg:mt-[40px] lg:max-w-[820px] lg:space-y-[14px]">
          {faq.map(({ question, answer }) => (
            <details
              key={question}
              className="group rounded-[16px] bg-white px-[18px] py-[14px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] lg:px-[26px] lg:py-[20px]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-[12px] font-['IBM_Plex_Serif'] text-[16px] text-[#1E2D30] lg:text-[19px] [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown className="h-[18px] w-[18px] shrink-0 text-[#066165] transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="mt-[10px] font-['IBM_Plex_Sans'] text-[13px] leading-[20px] text-[#3E4E68] lg:text-[16px] lg:leading-[25px]">
                {answer}
              </p>
            </details>
          ))}
        </Reveal>
      </section>

      {/* Chamada final */}
      <section className="bg-[#DCE8EA] px-4 pb-12 md:px-[48px] lg:px-[80px] lg:pb-[80px]">
        <Reveal className="rounded-[24px] bg-[#066165] px-[22px] py-[32px] text-center text-white shadow-[0_10px_30px_rgba(6,97,101,0.3)] lg:mx-auto lg:max-w-[1100px] lg:rounded-[32px] lg:px-[64px] lg:py-[56px]">
          <h2 className="font-['IBM_Plex_Serif'] text-[22px] leading-[29px] lg:text-[36px] lg:leading-[44px]">
            O sorriso que você merece está mais perto do que imagina.
          </h2>
          <p className="mx-auto mt-[12px] max-w-[620px] font-['IBM_Plex_Sans'] text-[14px] leading-[21px] text-white/85 lg:mt-[18px] lg:text-[18px] lg:leading-[28px]">
            Agende sua avaliação e descubra como a prótese protocolo pode devolver sua
            confiança para sorrir, comer e viver.
          </p>
          <div className="mt-[22px] lg:mt-[32px]">
            <CtaButton light>Quero agendar minha avaliação</CtaButton>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

export default ProteseProtocolo;
