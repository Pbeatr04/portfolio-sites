/* =====================================================
   CONFIGURAÇÃO: edite só este bloco para trocar de cliente
   ===================================================== */
const CONFIG = {
  name: "Ótica Meridiano",
  whatsapp: "5592999999999", // 55 + DDD + número, só dígitos
  address: "Rua Exemplo, 123, Centro\nManaus, AM",
  hours: "Segunda a sexta: 9h às 18h\nSábado: 9h às 13h", // CONFIRMAR com o dono
  warrantyMonths: 3,
  // price: null = sob consulta | time: [min, max] em minutos | warranty: false = sem garantia
  services: [
    {
      name: "Troca de parafuso",
      desc: "Substituição do parafuso solto ou perdido.",
      price: 25,
      time: [15, 15],
      warranty: true,
    },
    {
      name: "Desempenamento",
      desc: "Realinha a armação para assentar bem no rosto.",
      price: 35,
      time: [30, 30],
      warranty: false,
    },
    {
      name: "Desempenamento especial",
      desc: "Ajuste mais detalhado em armações que exigem mais cuidado.",
      price: 40,
      time: [40, 60],
      warranty: false,
    },
    {
      name: "Descravação de parafuso",
      desc: "Retira o parafuso preso ou travado.",
      price: 25,
      time: [30, 30],
      warranty: true,
    },
    {
      name: "Solda das peças",
      desc: "União de peças quebradas da armação.",
      price: 60,
      time: [60, 60],
      warranty: true,
    },
    {
      name: "Troca das plaquetas",
      desc: "Substituição das plaquetas de apoio no nariz.",
      price: null,
      time: [15, 15],
      warranty: true,
    },
    {
      name: "Adaptação de peça",
      desc: "Adaptação para consertar quando a peça original não serve.",
      price: 70,
      time: [60, 60],
      warranty: true,
    },
  ],
};

/* ===================== Código ===================== */
const $ = (id) => document.getElementById(id);
const brl = (n) => "R$ " + n.toLocaleString("pt-BR");
const fmtTime = (m) =>
  m < 60
    ? m + " min"
    : Math.floor(m / 60) +
      "h" +
      (m % 60 ? String(m % 60).padStart(2, "0") : "");
const fmtRange = (r) =>
  r[0] === r[1] ? fmtTime(r[0]) : fmtTime(r[0]) + " a " + fmtTime(r[1]);
const waLink = (msg) =>
  "https://wa.me/" +
  CONFIG.whatsapp +
  (msg ? "?text=" + encodeURIComponent(msg) : "");

document
  .querySelectorAll("[data-text=name]")
  .forEach((el) => (el.textContent = CONFIG.name));
$("year").textContent = new Date().getFullYear();
$("addressText").innerHTML = CONFIG.address.split("\n").join("<br>");
$("hoursText").innerHTML = CONFIG.hours.split("\n").join("<br>");
$("waLink").href = waLink();
$("framesLink").href = waLink(
  "Olá! Quero conhecer as armações mais resistentes da loja.",
);
const noWarranty = CONFIG.services
  .filter((s) => !s.warranty)
  .map((s) => s.name.toLowerCase());
$("warrantyNote").textContent =
  "Garantia de " +
  CONFIG.warrantyMonths +
  " meses nos serviços, exceto " +
  noWarranty.join(" e ") +
  ". Os valores são por serviço e podem mudar após a avaliação do óculos.";

// Monta a lista
const list = $("serviceList");
CONFIG.services.forEach((s, i) => {
  const row = document.createElement("label");
  row.className = "svc";
  row.innerHTML =
    '<input type="checkbox" data-i="' +
    i +
    '">' +
    '<span class="name">' +
    s.name +
    "</span>" +
    '<span class="price">' +
    (s.price ? brl(s.price) : "Sob consulta") +
    "</span>" +
    '<span class="desc">' +
    s.desc +
    "</span>" +
    '<span class="tags"><span class="tag">' +
    fmtRange(s.time) +
    "</span>" +
    (s.warranty
      ? '<span class="tag ok">Garantia de ' +
        CONFIG.warrantyMonths +
        " meses</span>"
      : '<span class="tag">Sem garantia</span>') +
    "</span>";
  list.appendChild(row);
});

// Resumo e mensagem
function update() {
  const picked = [...list.querySelectorAll("input:checked")].map(
    (c) => CONFIG.services[+c.dataset.i],
  );
  if (!picked.length) {
    $("sumTitle").textContent = "Nenhum serviço marcado";
    $("sumNote").textContent =
      "Você pode pedir o orçamento mesmo sem marcar nada.";
    $("quoteBtn").href = waLink(
      "Olá! Quero um orçamento de conserto de óculos. Vou enviar uma foto.",
    );
    return;
  }
  const total = picked.reduce((a, s) => a + (s.price || 0), 0);
  const tMin = picked.reduce((a, s) => a + s.time[0], 0);
  const tMax = picked.reduce((a, s) => a + s.time[1], 0);
  const hasConsult = picked.some((s) => s.price === null);
  const totalText = (hasConsult ? "a partir de " : "") + brl(total);
  $("sumTitle").textContent = "Estimativa: " + totalText;
  $("sumNote").textContent =
    "Tempo estimado: " +
    fmtRange([tMin, tMax]) +
    (hasConsult ? " · há item sob consulta" : "");
  const lines = picked.map((s) => "- " + s.name).join("\n");
  $("quoteBtn").href = waLink(
    "Olá! Quero um orçamento para:\n" +
      lines +
      "\nEstimativa da página: " +
      totalText +
      ". Vou enviar uma foto do óculos.",
  );
}
list.addEventListener("change", update);
update();
