// Golpe Zero — SPA sem framework (roteamento por hash, módulos ES nativos).
import { t, LANG, trocarIdioma } from "./i18n.js";
import { h, trocar, pararFala } from "./dom.js";
import { icone } from "./icones.js";
import { telaVerificar } from "./telas/verificar.js";
import { telaAprender } from "./telas/aprender.js";
import { telaPainel } from "./telas/painel.js";
import { telaFamilia } from "./telas/familia.js";
import { emDemo } from "./api.js";

const ROTAS = [
  { caminho: "/", nome: t("Verificar"), icone: "escudo", tela: telaVerificar, titulo: t("É golpe? Descubra antes de agir") },
  { caminho: "/aprender", nome: t("Aprender"), icone: "livro", tela: telaAprender, titulo: t("Aprenda a reconhecer golpes") },
  { caminho: "/familia", nome: t("Família"), icone: "familia", tela: telaFamilia, titulo: t("Modo Família") },
  { caminho: "/painel", nome: t("Números"), icone: "grafico", tela: telaPainel, titulo: t("Golpes em números") },
];

const main = document.getElementById("conteudo");

function montarNavegacao() {
  const links = (classe) =>
    ROTAS.map((r) => h("a", { href: `#${r.caminho}`, "data-rota": r.caminho, class: classe }, icone(r.icone), h("span", {}, r.nome)));
  trocar(document.getElementById("nav-topo"), h("span", { class: "nav-pilula", "aria-hidden": "true" }), links());
  trocar(document.getElementById("nav-baixo"), links());
}

function rotaAtual() {
  const caminho = (location.hash.replace(/^#/, "") || "/").split("?")[0];
  return ROTAS.find((r) => r.caminho === caminho) || ROTAS[0];
}

// pílula da navegação do topo: desliza até o link da página atual
function moverPilula(animar = true) {
  const nav = document.getElementById("nav-topo");
  const pilula = nav.querySelector(".nav-pilula");
  const atual = nav.querySelector('[aria-current="page"]');
  if (!pilula || !atual) return;
  if (!animar) pilula.style.transition = "none";
  pilula.style.width = `${atual.offsetWidth}px`;
  pilula.style.transform = `translateX(${atual.offsetLeft}px)`;
  if (!animar) requestAnimationFrame(() => { pilula.style.transition = ""; });
}

let primeira = true;
function navegar() {
  const usarVT = !primeira && document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (usarVT) document.startViewTransition(() => renderizar(true));
  else renderizar(false);
  primeira = false;
}

function renderizar(viaVT) {
  pararFala();
  const rota = rotaAtual();
  document.title = `${rota.titulo} · Golpe Zero`;
  document.querySelectorAll("[data-rota]").forEach((a) => {
    if (a.dataset.rota === rota.caminho) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  moverPilula(!primeira);
  const view = h("div", { class: viaVT ? "view-vt" : "view" });
  trocar(main, view);
  rota.tela(view);
  window.scrollTo({ top: 0 });
  if (document.activeElement && document.activeElement !== document.body) main.focus({ preventScroll: true });
}

// ---------- acessibilidade: tamanho da letra e alto contraste (só no aparelho) ----------
const raiz = document.documentElement;
const pref = { escala: Number(localStorage.getItem("gz.escala") || 1), contraste: localStorage.getItem("gz.contraste") === "1" };
function aplicarPreferencias() {
  raiz.style.setProperty("--escala", String(pref.escala));
  raiz.classList.toggle("contraste", pref.contraste);
  document.getElementById("contraste").setAttribute("aria-pressed", String(pref.contraste));
  localStorage.setItem("gz.escala", String(pref.escala));
  localStorage.setItem("gz.contraste", pref.contraste ? "1" : "0");
  requestAnimationFrame(() => moverPilula(false));
}
document.getElementById("fonte-mais").addEventListener("click", () => { pref.escala = Math.min(1.45, +(pref.escala + 0.1).toFixed(2)); aplicarPreferencias(); });
document.getElementById("fonte-menos").addEventListener("click", () => { pref.escala = Math.max(0.85, +(pref.escala - 0.1).toFixed(2)); aplicarPreferencias(); });
document.getElementById("contraste").addEventListener("click", () => { pref.contraste = !pref.contraste; aplicarPreferencias(); });

// ---------- idioma e textos fixos do index.html ----------
const botaoIdioma = document.getElementById("idioma");
botaoIdioma.textContent = LANG === "en" ? "PT" : "EN";
botaoIdioma.lang = LANG === "en" ? "pt-BR" : "en";
botaoIdioma.setAttribute("aria-label", LANG === "en" ? "Ver em português" : "View in English");
botaoIdioma.addEventListener("click", () => trocarIdioma(LANG === "en" ? "pt" : "en"));
document.querySelector(".pular").textContent = t("Pular para o conteúdo");
document.getElementById("fonte-menos").setAttribute("aria-label", t("Diminuir letra"));
document.getElementById("fonte-mais").setAttribute("aria-label", t("Aumentar letra"));
document.getElementById("contraste").setAttribute("aria-label", t("Alto contraste"));
document.getElementById("rodape-privacidade").textContent = t("Seu print é analisado e apagado na hora. Não guardamos nome, telefone ou mensagem.");

// faixa no topo: contexto para quem vem de fora do Brasil e aviso do modo demonstração
emDemo().then((demo) => {
  const faixa = document.getElementById("faixa");
  const partes = [];
  if (LANG === "en") partes.push(h("span", {}, t("Feito para o Brasil: protege idosos de golpes por Pix, WhatsApp e falsas centrais de banco.")));
  if (demo) {
    partes.push(h("span", {}, h("strong", {}, t("Versão de demonstração"), ". "),
      t("Esta versão roda inteira no seu navegador, com regras baseadas nos alertas da Febraban e do Banco Central. A versão completa usa IA (RAG com Ollama) num servidor próprio.")));
    trocar(document.getElementById("rodape-links"), "FIAP · Global Solution 2026.2 · CitizenTech · ",
      h("a", { href: "https://github.com/Autierii/golpe-zero", rel: "noopener" }, t("Código no GitHub")));
  }
  if (partes.length) { trocar(faixa, h("div", { class: "faixa-inner" }, ...partes)); faixa.hidden = false; }
});

montarNavegacao();
aplicarPreferencias();
window.addEventListener("resize", () => moverPilula(false));
document.fonts?.ready.then(() => moverPilula(false));
// brilho que segue o ponteiro nas superfícies (.spot)
document.addEventListener("pointermove", (e) => {
  const alvo = e.target.closest?.(".spot");
  if (!alvo) return;
  const r = alvo.getBoundingClientRect();
  alvo.style.setProperty("--mx", `${e.clientX - r.left}px`);
  alvo.style.setProperty("--my", `${e.clientY - r.top}px`);
}, { passive: true });
const topo = document.querySelector(".topo");
const marcarRolagem = () => topo.classList.toggle("rolou", window.scrollY > 8);
window.addEventListener("scroll", marcarRolagem, { passive: true });
marcarRolagem();
window.addEventListener("hashchange", navegar);
navegar();
