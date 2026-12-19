const NUMERO = "5592991414961";
const WHATSAPP_BASE = "https://wa.me/" + NUMERO + "?text=";

document.documentElement.classList.add("js");

document.querySelectorAll("[data-msg]").forEach((link) => {
  link.href = WHATSAPP_BASE + encodeURIComponent(link.dataset.msg);
  link.target = "_blank";
  link.rel = "noopener";
});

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
