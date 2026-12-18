/* ==========================================================
   NEXUS ODONTO | main.js
   ========================================================== */

// >>> EDITE AQUI: número com DDI + DDD (somente dígitos) e a mensagem inicial
const CONFIG = {
  whatsapp: "5500000000000",
  message: "Olá! Gostaria de agendar uma avaliação na Nexus Odonto."
};

// Todos os botões com [data-wa] abrem o WhatsApp
const waUrl = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.message)}`;
document.querySelectorAll("[data-wa]").forEach(el => {
  el.href = waUrl;
  el.target = "_blank";
  el.rel = "noopener";
});

// Cabeçalho ganha fundo ao rolar
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("solid", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Menu mobile
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
const setMenu = open => {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
};
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });

// Revelar elementos ao entrar na tela
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  items.forEach(el => io.observe(el));
} else {
  items.forEach(el => el.classList.add("in"));
}

// Vídeo em loop: botão de pausar/tocar, pausa fora da tela e com "reduzir movimento"
const video = document.getElementById("loopVideo");
const vbtn = document.getElementById("videoToggle");
if (video && vbtn) {
  const sync = () => {
    vbtn.textContent = video.paused ? "▶" : "❚❚";
    vbtn.setAttribute("aria-label", video.paused ? "Tocar vídeo" : "Pausar vídeo");
  };
  let manualPause = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (manualPause) { video.removeAttribute("autoplay"); video.pause(); }
  vbtn.addEventListener("click", () => {
    if (video.paused) { manualPause = false; video.play(); } else { manualPause = true; video.pause(); }
  });
  video.addEventListener("play", sync);
  video.addEventListener("pause", sync);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => {
      if (manualPause) return;
      en.isIntersecting ? video.play().catch(() => {}) : video.pause();
    }, { threshold: 0.25 }).observe(video);
  }
  sync();
}
