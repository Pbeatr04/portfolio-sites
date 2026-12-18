// SEU WHATSAPP: 55 + DDD + número, só dígitos (ex.: 5592999999999). Troque aqui e todos os botões atualizam.
const NUMERO = "5592991414961";

document.documentElement.classList.add("js");

const traducoesPtPt = {
  Contato: "Contacto",
  Portfólio: "Portefólio",
  "Projetos demonstrativos: nomes, contatos, preços, avaliações e conteúdos são ilustrativos; não representam clientes reais.":
    "Projetos demonstrativos: nomes, contactos, preços, avaliações e conteúdos são ilustrativos; não representam clientes reais.",
  "Criação de sites profissionais · R$ 500 no Pix":
    "Criação de sites profissionais · 500 €",
  "Criação de Landing Pages e sites sob medida para destacar sua empresa na internet. Tenha uma prévia visual rápida com IA, entrega ágil e suporte para ajustes, garantindo uma presença digital que":
    "Criação de landing pages e sites à medida para destacar a sua empresa na internet. Receba uma pré-visualização rápida com IA, entrega célere e apoio nos ajustes, garantindo uma presença digital que",
  "atrai mais clientes e impulsiona seus resultados.":
    "atrai mais clientes e impulsiona os seus resultados.",
  "Quero minha prévia visual": "Quero a minha pré-visualização",
  "Ver portfólio": "Ver portefólio",
  "Criação de sites e landing pages": "Criação de sites e landing pages",
  "Prévia visual rápida · Entrega ágil · Suporte para ajustes":
    "Pré-visualização rápida · Entrega célere · Apoio nos ajustes",
  "Seu cliente pesquisa antes de comprar.":
    "O seu cliente pesquisa antes de comprar.",
  "O que ele encontra sobre a sua empresa?":
    "O que encontra sobre a sua empresa?",
  ". Se sua empresa não tem um site profissional, você pode estar perdendo clientes antes mesmo de ter a chance de conversar com eles.":
    ". Se a sua empresa não tem um site profissional, pode estar a perder clientes antes mesmo de ter oportunidade de falar com eles.",
  "Um site transmite credibilidade, fortalece sua marca e transforma visitantes em novas oportunidades de negócio, todos os dias.":
    "Um site transmite credibilidade, fortalece a sua marca e transforma visitantes em novas oportunidades de negócio, todos os dias.",
  "Começar meu projeto agora →": "Começar o meu projeto agora →",
  "Modelos de site": "Modelos de site",
  "Landing page para apresentar tratamentos e agendar uma avaliação.":
    "Landing page para apresentar tratamentos e marcar uma avaliação.",
  "Formulário de agendamento": "Formulário de marcação",
  "Página de serviços de conserto com orçamento pelo WhatsApp.":
    "Página de serviços de reparação com orçamento pelo WhatsApp.",
  "Pedido de orçamento com foto": "Pedido de orçamento com fotografia",
  "Quer ver como sua empresa pode se destacar online?":
    "Quer saber como a sua empresa pode destacar-se online?",
  "Me conte sobre sua empresa e receba uma prévia personalizada do seu projeto.":
    "Conte-me sobre a sua empresa e receba uma pré-visualização personalizada do seu projeto.",
  "Falar no WhatsApp →": "Contactar pelo WhatsApp →",
  "Um processo simples e sem termos técnicos complicados.":
    "Um processo simples, sem termos técnicos complicados.",
  "Você responde algumas perguntas e envia fotos e vídeos relevantes do seu negócio.":
    "Responda a algumas perguntas e envie fotografias e vídeos relevantes do seu negócio.",
  "Análise e prévia visual": "Análise e pré-visualização",
  "Eu analiso o material e te envio uma pré-visualização de como o site ficaria.":
    "Analiso o material e envio-lhe uma pré-visualização de como ficará o site.",
  "Alinhamento de valor": "Definição do valor",
  "Se você gostar, combinamos o valor. Landing page: R$ 500. Com mais páginas, vira site e parte de R$ 1.200.":
    "Se gostar, combinamos o valor. Landing page: 500 €. Com mais páginas, passa a ser um site e começa nos 1 200 €.",
  "Hospedagem e domínio": "Alojamento e domínio",
  "Ficam por conta do próprio cliente.": "Ficam a cargo do cliente.",
  "Dois ajustes após a aprovação": "Duas revisões após a aprovação",
  "O primeiro são as mudanças que você quer fazer. O segundo é o refinamento, se for necessário.":
    "A primeira inclui as alterações que pretende. A segunda serve para um último ajuste, se necessário.",
  "Sobre a prévia visual:": "Sobre a pré-visualização:",
  "é uma demonstração inicial, feita com base nas informações que você enviar.":
    "é uma demonstração inicial, feita com base nas informações que enviar.",
  "Landing page, a partir de": "Landing page, desde",
  "R$ 500": "500 €",
  "no Pix": "valor do projeto",
  "Site com mais páginas, a partir de": "Site com mais páginas, desde",
  "R$ 1.200": "1 200 €",
  "valor alinhado após a prévia": "valor combinado após a pré-visualização",
  "Prévia visual antes de você decidir": "Pré-visualização antes de decidir",
  "2 ajustes: mudanças que você quiser e refinamento":
    "Duas revisões: alterações pretendidas e refinamento",
  "Suporte até o site ficar do jeito que seu negócio merece":
    "Apoio até o site ficar como o seu negócio merece",
  "Layout adaptado para celular, tablet e computador":
    "Layout adaptado para telemóvel, tablet e computador",
  "Por conta do cliente:": "A cargo do cliente:",
  "hospedagem e domínio.": "alojamento e domínio.",
  "Solicitar minha prévia visual": "Pedir a minha pré-visualização",
  "O que perguntam": "O que perguntam",
  "antes de fechar": "antes de contratar",
  "Uma landing page custa R$ 500 no Pix. Se tiver mais páginas, vira um site e o valor parte de R$ 1.200. Alinhamos o valor final pelo WhatsApp, depois da prévia.":
    "Uma landing page custa 500 €. Se tiver mais páginas, passa a ser um site e o valor começa nos 1 200 €. Combinamos o valor final pelo WhatsApp, após a pré-visualização.",
  "Como funciona a prévia visual?": "Como funciona a pré-visualização?",
  "Você responde um formulário sobre a empresa e envia fotos e vídeos. Eu analiso o material e te envio uma prévia. Só se você gostar é que alinhamos o valor.":
    "Preencha um formulário sobre a empresa e envie fotografias e vídeos. Analiso o material e envio-lhe uma pré-visualização. Só se gostar é que combinamos o valor.",
  "A entrega é ágil. O prazo exato depende do tamanho do projeto, e combinamos tudo pelo WhatsApp.":
    "A entrega é rápida. O prazo exato depende da dimensão do projeto; combinamos tudo pelo WhatsApp.",
  "Hospedagem e domínio estão incluídos?":
    "Alojamento e domínio estão incluídos?",
  "Não. Hospedagem e domínio ficam por conta do próprio cliente.":
    "Não. O alojamento e o domínio ficam a cargo do cliente.",
  "Sim, são 2 ajustes depois da aprovação: o primeiro para as mudanças que você quer fazer e o segundo para o refinamento, se precisar.":
    "Sim. São duas revisões após a aprovação: a primeira para as alterações que pretende e a segunda para o refinamento, se necessário.",
  "Com quem eu vou falar?": "Com quem vou falar?",
  "Direto comigo, Polyana, pelo WhatsApp, do primeiro contato até a entrega.":
    "Fala diretamente comigo, Polyana, pelo WhatsApp, desde o primeiro contacto até à entrega.",
  "Olá, Polyana! Vim pelo seu site e quero conversar.":
    "Olá, Polyana! Encontrei o seu site e gostaria de conversar.",
  "Olá, Polyana! Quero minha prévia visual do site.":
    "Olá, Polyana! Gostaria de receber uma pré-visualização do site.",
  "Olá, Polyana! Quero descobrir como está a minha presença digital.":
    "Olá, Polyana! Gostaria de saber como está a minha presença digital.",
  "Olá, Polyana! Quero um site como o da Vittaderme Estética.":
    "Olá, Polyana! Gostaria de um site como o da Vittaderme Estética.",
  "Olá, Polyana! Quero um site como o da Ótica Meridiano.":
    "Olá, Polyana! Gostaria de um site como o da Ótica Meridiano.",
  "Olá, Polyana! Quero ver como ficaria o meu site.":
    "Olá, Polyana! Gostaria de ver como ficaria o meu site.",
  "Olá, Polyana! Quero solicitar a minha prévia visual.":
    "Olá, Polyana! Gostaria de pedir uma pré-visualização do meu site.",
};

const mensagensPtPt = {
  "Olá, Polyana! Vim pelo seu site e quero conversar.":
    "Olá, Polyana! Encontrei o seu site e gostaria de conversar.",
  "Olá, Polyana! Quero minha prévia visual do site.":
    "Olá, Polyana! Gostaria de receber uma pré-visualização do site.",
  "Olá, Polyana! Quero descobrir como está a minha presença digital.":
    "Olá, Polyana! Gostaria de saber como está a minha presença digital.",
  "Olá, Polyana! Quero um site como o da Vittaderme Estética.":
    "Olá, Polyana! Gostaria de um site como o da Vittaderme Estética.",
  "Olá, Polyana! Quero um site como o da Ótica Meridiano.":
    "Olá, Polyana! Gostaria de um site como o da Ótica Meridiano.",
  "Olá, Polyana! Quero ver como ficaria o meu site.":
    "Olá, Polyana! Gostaria de ver como ficaria o meu site.",
  "Olá, Polyana! Quero solicitar a minha prévia visual.":
    "Olá, Polyana! Gostaria de pedir uma pré-visualização do meu site.",
};

const whatsappLinks = Array.from(document.querySelectorAll("[data-msg]"));
whatsappLinks.forEach((link) => {
  link.dataset.msgBr = link.dataset.msg;
});

function atualizarLinksWhatsApp(locale) {
  whatsappLinks.forEach((link) => {
    const mensagemOriginal = link.dataset.msgBr;
    const mensagem =
      locale === "pt-PT"
        ? mensagensPtPt[mensagemOriginal] || mensagemOriginal
        : mensagemOriginal;

    link.dataset.msg = mensagem;
    link.href =
      "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(mensagem);
    link.target = "_blank";
    link.rel = "noopener";
  });
}

const textNodes = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  if (
    node.parentElement &&
    node.parentElement.closest("script, style, svg, iframe")
  )
    continue;
  if (node.nodeValue.trim()) textNodes.push({ node, original: node.nodeValue });
}

const languageButton = document.getElementById("language-toggle");
const description = document.querySelector('meta[name="description"]');
const photo = document.querySelector(".eu img");
const whatsappLabels = document.querySelectorAll(".zap, .flutua");
const previewFrames = document.querySelectorAll(".preview-frame");

function aplicarIdioma(locale) {
  const isPtPt = locale === "pt-PT";
  document.documentElement.lang = locale;

  textNodes.forEach(({ node, original }) => {
    const key = original.trim();
    const translated = isPtPt ? traducoesPtPt[key] : undefined;
    if (translated === undefined) {
      node.nodeValue = original;
      return;
    }

    const leading = original.match(/^\s*/)[0];
    const trailing = original.match(/\s*$/)[0];
    node.nodeValue = leading + translated + trailing;
  });

  if (description) {
    description.content = isPtPt
      ? "Criação de landing pages e sites à medida, com pré-visualização rápida."
      : "Criação de landing pages e sites sob medida, com prévia visual rápida.";
  }
  if (photo)
    photo.alt = isPtPt
      ? "Fotografia de Polyana Silva"
      : "Foto de Polyana Silva";
  whatsappLabels.forEach((label) => {
    label.setAttribute(
      "aria-label",
      isPtPt ? "Contactar pelo WhatsApp" : "Chamar no WhatsApp",
    );
  });
  previewFrames.forEach((frame) => {
    const name = frame.title.replace(
      /^Prévia do site |^Pré-visualização do site /,
      "",
    );
    frame.title =
      (isPtPt ? "Pré-visualização do site " : "Prévia do site ") + name;
  });

  languageButton.textContent = isPtPt ? "PT-BR" : "PT-PT";
  languageButton.lang = isPtPt ? "pt-BR" : "pt-PT";
  languageButton.setAttribute(
    "aria-label",
    isPtPt
      ? "Mudar para português do Brasil"
      : "Mudar para português de Portugal",
  );
  atualizarLinksWhatsApp(locale);
}

languageButton.hidden = false;
languageButton.addEventListener("click", () => {
  aplicarIdioma(document.documentElement.lang === "pt-BR" ? "pt-PT" : "pt-BR");
});
aplicarIdioma("pt-BR");

const portfolioTrack = document.getElementById("portfolio-track");
const portfolioControls = document.querySelector(".portfolio-controls");
const portfolioPrevious = document.querySelector("[data-portfolio-prev]");
const portfolioNext = document.querySelector("[data-portfolio-next]");

if (portfolioTrack && portfolioControls && portfolioPrevious && portfolioNext) {
  const updatePortfolioControls = () => {
    const maxScroll = portfolioTrack.scrollWidth - portfolioTrack.clientWidth;
    portfolioPrevious.disabled = portfolioTrack.scrollLeft <= 1;
    portfolioNext.disabled = portfolioTrack.scrollLeft >= maxScroll - 1;
  };

  const scrollPortfolio = (direction) => {
    const firstCard = portfolioTrack.querySelector(".proj");
    if (!firstCard) return;

    const gap = parseFloat(getComputedStyle(portfolioTrack).columnGap) || 0;
    portfolioTrack.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  portfolioControls.hidden = false;
  portfolioPrevious.addEventListener("click", () => scrollPortfolio(-1));
  portfolioNext.addEventListener("click", () => scrollPortfolio(1));
  portfolioTrack.addEventListener("scroll", updatePortfolioControls, {
    passive: true,
  });
  window.addEventListener("resize", updatePortfolioControls, {
    passive: true,
  });

  let dragStartX = 0;
  let dragStartScroll = 0;
  let isDragging = false;

  portfolioTrack.addEventListener("pointerdown", (event) => {
    if (
      event.pointerType !== "mouse" ||
      event.button !== 0 ||
      event.target.closest("a, button")
    )
      return;

    isDragging = true;
    dragStartX = event.clientX;
    dragStartScroll = portfolioTrack.scrollLeft;
    portfolioTrack.classList.add("is-dragging");
    portfolioTrack.setPointerCapture(event.pointerId);
  });

  portfolioTrack.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    portfolioTrack.scrollLeft =
      dragStartScroll - (event.clientX - dragStartX);
  });

  const stopPortfolioDrag = () => {
    isDragging = false;
    portfolioTrack.classList.remove("is-dragging");
  };
  portfolioTrack.addEventListener("pointerup", stopPortfolioDrag);
  portfolioTrack.addEventListener("pointercancel", stopPortfolioDrag);

  updatePortfolioControls();
}

// Seções aparecem suavemente ao entrar na tela.
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("on");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".rev").forEach((el) => io.observe(el));
