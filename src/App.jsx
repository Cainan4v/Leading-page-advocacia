import DivMarquee from "./components/DivMarquee";
import { useState, useEffect } from "react";

function App() {
  const itemss = [
    { text: "Civil", imgSrc: "/img/direito-civil.png" },
    { text: "Trabalhista", imgSrc: "/img/trabalhador.png" },
    { text: "imobiliário", imgSrc: "/img/comprar-casa.png" },
    { text: "Penal", imgSrc: "/img/justica.png" },
    { text: "Empresarial", imgSrc: "/img/pasta.png" },
    { text: "Família", imgSrc: "/img/familia.png" },
  ];

  const services = [
    {
      img: "/img/direito-civil.png",
      title: "Direito Civil",
      desc: "Atuação ampla em questões envolvendo relações entre particulares, como elaboração e revisão de contratos, demandas de responsabilidade civil, ações de indenização por danos materiais e morais, além de suporte jurídico em conflitos obrigacionais e patrimoniais. O objetivo é garantir a proteção dos direitos individuais, a resolução eficiente de litígios e a prevenção de riscos jurídicos por meio de orientação especializada.",
    },
    {
      img: "/img/trabalhador.png",
      title: "Direito Trabalhista",
      desc: "Atendimento voltado tanto para trabalhadores quanto para empregadores, com foco na garantia dos direitos trabalhistas, prevenção de passivos e regularização de relações de trabalho. Inclui atuação em ações de verbas rescisórias, horas extras, assédio moral, acidentes de trabalho, bem como consultoria completa para empresas na adequação às normas trabalhistas e elaboração de contratos e políticas internas.",
    },
    {
      img: "/img/familia.png",
      title: "Direito de Família",
      desc: "Atuação humana e estratégica em casos envolvendo relações familiares, como divórcios consensuais ou litigiosos, guarda de filhos, pensão alimentícia, partilha de bens e reconhecimento ou dissolução de união estável. O foco é conduzir situações sensíveis com segurança jurídica, confidencialidade e cuidado, buscando sempre soluções equilibradas e que protejam o bem-estar familiar.",
    },
    {
      img: "/img/pasta.png",
      title: "Direito Empresarial",
      desc: "Consultoria e assessoria jurídica completa para empresas de todos os portes, abrangendo contratos comerciais, estruturação societária, planejamento estratégico e prevenção de riscos. Inclui suporte na constituição de empresas, governança corporativa, resolução de conflitos societários, análise jurídica de operações e acompanhamento constante das necessidades do negócio para garantir segurança e crescimento sustentável.",
    },
    {
      img: "/img/justica.png",
      title: "Direito Penal",
      desc: "Atuação técnica na defesa de investigados e réus em qualquer fase do processo criminal, desde o acompanhamento em delegacias até audiências e tribunais. Engloba crimes comuns, crimes contra o patrimônio, crimes contra a honra e demais infrações penais. O serviço prioriza a proteção dos direitos individuais, ampla defesa e aplicação rigorosa das garantias legais.",
    },
    {
      img: "/img/comprar-casa.png",
      title: "Direito Imobiliário",
      desc: "Atuação voltada a todas as questões relacionadas a imóveis, incluindo regularização de propriedades, elaboração e análise de contratos de locação, compra e venda e usucapião. Também envolve suporte em disputas possessórias, condomínios, financiamentos e transações imobiliárias, garantindo segurança jurídica e evitando riscos nas negociações e no uso de propriedades.",
    },
  ];

  const reviews = [
    {
      name: "Antonio Silva",
      stars: 5,
      text: "Excelente atendimento e profissionalismo impecável. Recomendo fortemente !",
      img: "/img/pessoa1.png",
    },
    {
      name: "João Pereira",
      stars: 5,
      text: "Ágil, educado e extremamente competente. Resolveu meu caso com maestria.",
      img: "/img/pessoa2.png",
    },
    {
      name: "Carlos Lima",
      stars: 4,
      text: "Atendimento muito atencioso. Ótima experiência geral.",
      img: "/img/pessoa3.png",
    },
    {
      name: "Ana Martins",
      stars: 5,
      text: "Profissional dedicado e esclarecedor. Voltarei a contratar quando necessário.",
      img: "/img/pessoa4.png",
    },
    {
      name: "zoro Gomes",
      stars: 4,
      text: "Muito bom atendimento, objetivo e eficiente.",
      img: "/img/pessoa6.png",
    },
    {
      name: "Amanda Teixeira",
      stars: 5,
      text: "Serviço impecável. Superou minhas expectativas!",
      img: "/img/pessoa5.png",
    },
  ];
  const infos = [
    {
      img: "/img/relogio.png",
      titulo: "Horário de Atendimento",
      descricao: "Segunda a Sexta • 08h às 18h",
    },
    {
      img: "/img/telefone.png",
      titulo: "Número para Contato",
      descricao: "(11) 99999-9999",
    },
    {
      img: "/img/mapas-e-bandeiras.png",
      titulo: "Escritório",
      descricao: "Av. Exemplo, 1200 - São Paulo, SP",
    },
  ];

  const duvidas = [
    {
      duvida: "Quanto tempo demora um processo",
      reposta:
        "A duração de um processo depende do tipo de ação, da complexidade, do volume de provas e do andamento do judiciário local. Um advogado experiente pode explicar as etapas e fornecer uma estimativa aproximada, além de trabalhar para que tudo ocorra da forma mais rápida possível.",
    },
    {
      duvida: "Quanto custa contratar um advogado",
      reposta:
        "Os honorários variam conforme a complexidade do caso, o tempo necessário para resolução e a área do Direito envolvida. Em muitos atendimentos, o advogado faz uma análise inicial sem compromisso para entender a situação e informar com transparência os valores envolvidos.",
    },
    {
      duvida: "Preciso mesmo de um advogado para resolver meu problema",
      reposta:
        "Embora algumas questões possam ser resolvidas administrativamente, a orientação jurídica evita erros, garante que seus direitos sejam preservados e aumenta as chances de um resultado favorável. Em processos judiciais, na maioria dos casos, a presença de um advogado é obrigatória.",
    },
    {
      duvida: "Meu caso será mantido em sigilo",
      reposta:
        "Sim. Advogados são obrigados por lei a manter sigilo profissional sobre todas as informações compartilhadas pelo cliente. Isso garante privacidade total e segurança jurídica durante o atendimento e no decorrer do processo.",
    },
  ];

  const [index, setIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  // Ajusta quantas avaliações aparecem de acordo com o tamanho da tela
  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 640) setVisibleCount(1); // mobile
      else if (window.innerWidth < 1024) setVisibleCount(2); // tablet
      else setVisibleCount(3); // desktop
    };

    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  const next = () => {
    if (index + visibleCount < reviews.length) setIndex(index + 1);
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const [mostrar, setMostrar] = useState(true);

  return (
    <div
      style={{ fontFamily: "Ubuntu" }}
      className="min-h-screen flex flex-col bg-white"
    >
      <header
        id="home"
        className="bg-white text-[#513928] py-4 items-center justify-center text-center w-full font-bold"
      >
        <div className="w-full flex justify-center container mx-auto">
          <div className="w-1/2 place-content-center">
            <div className="">
              <span className="">
                Atendimento em todo Brasil, Santo andré - SP
              </span>
            </div>
          </div>
          <div className="w-1/2 px-5 md:px-0">
            <div className="justify-around xl:flex">
              <a
                href="#"
                className="text-center flex hover:opacity-65 transition-opacity items-center"
              >
                <div className="px-2 hidden md:block">
                  <img className="w-6" src="/img/e-mail (1).png" alt="Email" />
                </div>
                <div className="text-center place-content-center">
                  <span>RafaelAdvoagdo@gmail.com</span>
                </div>
              </a>
              <a
                href="#"
                className="text-center flex hover:opacity-65 transition-opacity items-center"
              >
                <div className="px-2 hidden md:block">
                  <img className="w-6" src="/img/whatsapp1.png" alt="numero" />
                </div>
                <div className="text-center place-content-center">
                  <span>(11) 99999-9999</span>
                </div>
              </a>
              <a
                href="#"
                className="text-center flex hover:opacity-65 transition-opacity items-center"
              >
                <div className="px-2 hidden md:block">
                  <img
                    className="w-6"
                    src="/img/instagram.png"
                    alt="instagram"
                  />
                </div>
                <div className="text-center place-content-center">
                  <span>Instagram</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </header>
      <section
        className="w-full bg-[url(/img/Imagefx6.png)] bg-[#3d2b1e] bg-cover bg-center bg-blend-lighten"
        onMouseEnter={() => setMostrar(false)}
      >
        <div className="container mx-auto flex flex-col md:flex-row items-center min-h-screen px-5 xl:px-20 py-16">
          {/* Lado Esquerdo - Texto */}
          <div className="w-full md:w-1/2 flex flex-col gap-6">
            {/* Título */}
            <h2 className="text-3xl md:text-4xl font-bold text-[#D9D9D9]">
              Seu direito é a minha prioridade
            </h2>

            {/* Linha separadora */}
            <div className="rounded flex">
              <div className="w-25 h-1 bg-green-500 rounded mr-1"></div>
              <div className="bg-green-500 rounded-2xl h-1 mx-1 w-1"></div>
              <div className="bg-green-500 rounded-2xl h-1 mx-1 w-1"></div>
              <div className="bg-green-500 rounded-2xl h-1 mx-1 w-1"></div>
            </div>

            {/* Descrição */}
            <p className="text-gray-100 leading-relaxed">
              Atuação jurídica focada em proteger o que é mais importante para
              você. Com experiência, clareza e comprometimento, ofereço soluções
              personalizadas para cada caso, garantindo segurança jurídica,
              orientação estratégica e acompanhamento completo em todas as
              etapas. Seu problema é tratado com seriedade, responsabilidade e
              total sigilo profissional.
            </p>

            {/* Botão */}
            <button className="w-fit px-6 flex py-3 bg-green-500 text-white font-semibold rounded-lg shadow hover:bg-green-600 transition">
              <div className="place-content-center pr-3">
                <img src="/img/whatsapp2.png" alt="Whatsapp" className="w-9" />
              </div>
              <div className="text-center place-content-center">
                <span>entre em contato</span>
              </div>
            </button>
          </div>

          {/* Lado Direito - Imagem centralizada */}
          <div
            data-aos="fade-left"
            className="w-full md:w-1/2 flex items-center justify-center mt-10 md:mt-0"
          >
            <img
              src="/img/rafael-removebg.png"
              alt="Advogado"
              className="w-100 h-120 object-cover rounded-[70rem]"
            />
          </div>
        </div>
      </section>
      <section className="w-full bg-gray-900 text-white relative overflow-hidden">
        {/* Container do letreiro */}
        <div className="overflow-hidden w-full bg-white pb-15 pt-30">
          <div
            className="flex animate-marquee whitespace-nowrap"
            style={{
              animation: "marquee 15s linear infinite",
            }}
          >
            {itemss.concat(itemss).map((item, idx) => (
              <DivMarquee key={idx} text={item.text} imgSrc={item.imgSrc} />
            ))}
          </div>
        </div>
      </section>
      <section
        id="sobre"
        data-aos="fade-up"
        className="w-full bg-[#D9D9D9]"
        onMouseEnter={() => setMostrar(true)}
      >
        <div className="container mx-auto flex flex-col md:flex-row justify-items-start px-5 xl:px-20 gap-5 md:gap-20">
          {/* Texto principal */}
          <div className="md:col-span-2 flex flex-col justify-center not-md:py-20">
            <h2 className=" text-3xl md:text-4xl leading-0 font-bold text-[#373737] mb-10">
              Sobre Mim
            </h2>
            <div className="w-30 bg-[#513928] h-2.5 mb-15 rounded-[3px]"></div>
            <p className="text-[#364153] leading-relaxed mb-4">
              Meu nome é Dr. Rafael Moreira, advogado especializado em Direito
              Civil, Trabalhista e de Família, com atuação dedicada à defesa dos
              interesses de pessoas e empresas. Ao longo da minha trajetória
              profissional, desenvolvi uma abordagem baseada na clareza, ética e
              comprometimento, buscando sempre oferecer soluções jurídicas
              eficientes e personalizadas.
            </p>
            <p className="text-[#364153] leading-relaxed">
              Acredito que cada caso é único e merece atenção individualizada.
              Por isso, trabalho de forma próxima ao cliente, esclarecendo
              dúvidas, orientando sobre riscos e propondo estratégias sólidas
              para alcançar os melhores resultados possíveis. Meu objetivo é
              garantir segurança jurídica, prevenir conflitos e conduzir
              processos com responsabilidade e transparência.
            </p>
          </div>

          {/* Card à direita */}
          <div
            data-aos="fade-up"
            data-aos-duration="3000"
            className="bg-[#513928] shadow-lg rounded-bl-4xl p-6 flex flex-col justify-center place-content-center text-center mb-10"
          >
            <div className="my-20 min-w-60">
              <div className="place-content-center flex m-6">
                <img
                  className="w-full rounded-[5px]"
                  src="/img/rafael.png"
                  alt=""
                />
              </div>
              <div className="w-45 bg-[#1a1616] h-2.5 rounded-[3px] mx-auto"></div>
              <p className="text-[#C0C0C0] p-6">
                Além da atuação em processos, também ofereço consultoria
                preventiva, ajudando empresas e pessoas físicas
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="atuacao"
        data-aos="fade-up"
        className="w-full bg-[#D9D9D9] px-6 md:px-12 text-gray-900"
      >
        <div className="mx-auto container px-5 xl:px-20 py-15 xl:py-20">
          {/* Título da seção */}
          <h2 className="text-3xl md:text-4xl font-extrabold mb-10 text-center leading-0 text-[#373737]">
            Áreas de Atuação
          </h2>
          <div className="w-47 h-2.5 bg-[#513928] mx-auto mb-20 rounded-[3px]"></div>

          {/* Grid de cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                data-aos="fade-up"
                data-aos-duration="3000"
                key={index}
                className="flex flex-col bg-white p-6 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                {/* Linha superior: imagem + título */}
                <div className="flex items-center gap-4 mb-3">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-16 h-16 object-contain"
                  />
                  <h3 className="text-lg font-semibold text-[#373737]">
                    {service.title}
                  </h3>
                </div>

                {/* Descrição abaixo */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        id="avaliacoes"
        data-aos="fade-up"
        className="w-full bg-[url(/img/tribunal.png)] bg-fixed bg-center bg-cover"
      >
        <div className="mx-auto container px-5 xl:px-20 py-15 xl:py-25">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-10 text-center leading-0 text-[#ffffff]">
            Avaliações
          </h2>
          <div className="w-40 h-2 bg-[#afa345] mx-auto mb-20 rounded-md"></div>

          {/* Wrapper externo */}
          <div className="relative w-full overflow-hidden">
            {/* Faixa deslizante */}
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${index * (100 / visibleCount)}%)`,
              }}
            >
              {reviews.map((review, i) => (
                <div key={i} className="w-full sm:w-1/2 lg:w-1/3 p-4 shrink-0">
                  <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 h-full text-center">
                    <img
                      src={review.img}
                      alt={review.name}
                      className="w-16 h-16 rounded-full mx-auto mb-4 border border-gray-300 object-cover"
                    />

                    <h4 className="text-sm font-semibold text-[#373737] text-center">
                      {review.name}
                    </h4>

                    <div className="flex justify-center text-yellow-500 text-xl mb-3">
                      {"★".repeat(review.stars)}
                    </div>

                    <p className="text-gray-700 leading-relaxed text-sm mb-4 text-center">
                      “{review.text}”
                    </p>

                  </div>
                </div>
              ))}
            </div>

            {/* Botões */}
            <button
              onClick={prev}
              disabled={index === 0}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-[#513928] text-white px-4 py-3 rounded-full shadow-md disabled:opacity-40 hover:scale-105 transition"
            >
              <img src="/img/voltar.png" alt="whatsapp" className="w-4" />
            </button>

            <button
              onClick={next}
              disabled={index + visibleCount >= reviews.length}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-[#513928] text-white px-4 py-3 rounded-full shadow-md disabled:opacity-40 hover:scale-105 transition"
            >
              <img src="/img/proximo.png" alt="whatsapp" className="w-4" />
            </button>
          </div>
        </div>
      </section>
      <section id="contato" data-aos="fade-up" className="w-full bg-[#D9D9D9]">
        <div className="container mx-auto py-15 xl:py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-10 text-center leading-0 text-[#373737]">
            Contato
          </h2>
          <div className="w-20 h-2 bg-[#513928] mx-auto mb-20 rounded-md"></div>
          <div className="bg-[#513928] px-5 xl:px-20 py-5 xl:py-20">
            <h2 className="text-3xl md:text-4xl font-extrabold my-20 xl:my-0 xl:mb-20 text-center text-gray-300">
              Conheça nosso Escritorio
            </h2>
            <div className="flex justify-center flex-col-reverse md:flex-row items-center">
              <div className="w-full md:w-1/2 p-6 space-y-8 rounded-2xl">
                {infos.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <img
                      src={item.img}
                      alt={item.titulo}
                      className="w-7 h-7 object-contain"
                    />

                    <div className="flex flex-col justify-center">
                      <h3 className="text-xl font-semibold text-white leading-tight">
                        {item.titulo}
                      </h3>
                      <p className="text-gray-300 text-sm mt-1 max-w-xs">
                        {item.descricao}
                      </p>
                    </div>
                  </div>
                ))}
                <button className="w-fit px-6 flex py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition mt-15">
                  <div className="place-content-center pr-3">
                    <img
                      src="/img/whatsapp2.png"
                      alt="Whatsapp"
                      className="w-11"
                    />
                  </div>
                  <div className="text-center place-content-center">
                    <span>Falar com advogado</span>
                  </div>
                </button>
              </div>
              <div className="w-full md:w-1/2 flex place-content-center px-0 xl:px-20 mb-10">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7307.281003860265!2d-46.4948081546212!3d-23.68881088098592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce4278871d7eef%3A0x9eaaca862adb4ede!2sSanto%20Andr%C3%A9%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1764787829672!5m2!1spt-BR!2sbr"
                  width="600"
                  height="450"
                  style={{ border: 0 }}
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section data-aos="fade-up" className="w-full bg-[#D9D9D9]">
        <div className="container mx-auto py-15 xl:py-20 px-5 xl:px-20 justify-items-start">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-10 leading-0 text-[#373737]">
            Duvidas Frequentes
          </h2>
          <div className="w-20 h-2 bg-[#513928] mb-20 rounded-md"></div>

          {duvidas.map((items, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                onClick={() => toggle(index)}
                className="sw-full mb-8 cursor-pointer"
              >
                {/* Cabeçalho */}
                <div
                  className={`w-full flex justify-between bg-linear-180 from-[#513928] to-[#775d4b] items-center py-3 px-2 xl:px-10 transition-all duration-300 ease-in-out ${
                    isOpen ? "rounded-t-xl" : "rounded-xl"
                  }`}
                >
                  <h3 className="text-[18px] font-semibold">{items.duvida}?</h3>
                  <img
                    className="mx-3"
                    src={`${
                      isOpen ? "/img/seta-cima.png" : "/img/seta-baixo.png"
                    }`}
                    alt=""
                  />
                </div>

                {/* Conteúdo animado */}
                <div
                  className={`
          overflow-hidden transition-all duration-300 ease-in-out
          ${
            isOpen
              ? "max-h-[500px] opacity-100 translate-y-0"
              : "max-h-0 opacity-0 -translate-y-0.5"
          }
          w-full bg-white
        `}
                >
                  <div className="p-5">
                    <p className="text-[#364153] leading-relaxed mb-4">
                      {items.reposta}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <footer className="bg-[#D9D9D9] text[#373737] pb-6">
        <div className="w-full h-10 bg-[#513928]"></div>
        <div className="container max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 pt-6 px-6">
          {/* 1. SOBRE MIM */}
          <div>
            <h3 className="text-xl font-bold mb-4">Sobre Mim</h3>
            <p className="text-sm text-[#364153] leading-relaxed">
              Dr. Rafael Moreira advogado especializado em Direito Civil,
              Trabalhista e de Família, atuando na defesa de pessoas e empresas.
              Trabalha com clareza, ética e comprometimento, oferecendo soluções
              jurídicas personalizadas. Valoriza o atendimento individualizado,
              orienta sobre riscos e define estratégias para melhores
              resultados, sempre focando em segurança jurídica, prevenção de
              conflitos e transparência nos processos.
            </p>
          </div>

          {/* 2. LINKS RÁPIDOS */}
          <div>
            <h3 className="text-xl font-bold mb-4">Links Rápidos</h3>

            <ul className="flex flex-col gap-3 text-sm text-[#364153]">
              {[
                { name: "Início", link: "#home" },
                { name: "Sobre", link: "#sobre" },
                { name: "Atuações", link: "#atuacao" },
                { name: "Avaliações", link: "#avaliacoes" },
                { name: "Contato", link: "#contato" },
              ].map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.link}
                    className="flex items-center gap-2 hover:text-black transition hover:scale-110"
                  >
                    <span className="text-lg font-bold leading-none">
                      {">"}
                    </span>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. REDES SOCIAIS */}
          <div>
            <h3 className="text-xl font-bold mb-4">Redes Sociais</h3>

            <div className="flex items-center gap-4">
              <a href="https://facebook.com" target="_blank">
                <img
                  src="/img/facebook.png"
                  className="w-8 h-8 hover:opacity-80"
                />
              </a>
              <a href="https://instagram.com" target="_blank">
                <img
                  src="/img/instagram(2).png"
                  className="w-8 h-8 hover:opacity-80"
                />
              </a>
              <a href="https://linkedin.com" target="_blank">
                <img
                  src="/img/linkedin.png"
                  className="w-8 h-8 hover:opacity-80"
                />
              </a>
              <a href="https://whatsapps.com" target="_blank">
                <img
                  src="/img/whatsapp(2).png"
                  className="w-8 h-8 hover:opacity-80"
                />
              </a>
            </div>
          </div>

          {/* 4. MAPA */}
          <div>
            <h3 className="text-xl font-bold mb-4">Mapa</h3>

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18..."
              width="100%"
              height="180"
              style={{ border: 0 }}
              loading="lazy"
              className="rounded-lg shadow-lg"
            ></iframe>
          </div>
        </div>
        <div className="text-center text-gray-500 text-sm mt-10">
          © Cainan Jose {new Date().getFullYear()} - Todos os direitos
          reservados.
        </div>
      </footer>
      <a
        href=""
        className="fixed right-2 bottom-2 h-17 w-17 bg-green-500 rounded-full flex justify-center items-center hover:scale-105"
      >
        <img src="/img/whatsapp2.png" alt="whatsapp" className="w-12" />
      </a>
      <a
        href="#home"
        className={`fixed right-5 bottom-25 h-12 w-12 bg-yellow-200 rounded-full flex justify-center items-center hover:scale-105 ${
          mostrar ? "block" : "hidden"
        }`}
      >
        <img src="/img/acima.png" alt="whatsapp" className="w-6" />
      </a>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-30%); }
        }
      `}</style>
    </div>
  );
}

export default App;
