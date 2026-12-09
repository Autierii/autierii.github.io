// Tela principal: colar texto ou mandar print -> veredito com medidor de risco,
// próximo passo, sinais, fonte oficial, leitura em voz alta e aviso à família.
import { t } from "../i18n.js";
import { h, s, trocar, falar, pararFala, anunciar } from "../dom.js";
import { icone } from "../icones.js";
import { EXEMPLOS, nomeDoGolpe } from "../conteudo.js";
import { botaoAvisarFamilia } from "./familia.js";
import { emDemo, analisarLocal } from "../api.js";

const VEREDITOS = {
  golpe:      { classe: "golpe",  risco: 0.93, cor: "#b42318", titulo: t("É golpe!"),                     sub: t("Não faça nada do que a mensagem pede.") },
  suspeito:   { classe: "duvida", risco: 0.66, cor: "#c27803", titulo: t("Muito suspeito"),               sub: t("Trate como golpe até confirmar pelo canal oficial.") },
  nao_consta: { classe: "duvida", risco: 0.5,  cor: "#c27803", titulo: t("Não encontramos esse caso"),    sub: t("Não está nas fontes oficiais que conhecemos. Na dúvida, não pague e confirme.") },
  legitimo:   { classe: "ok",     risco: 0.18, cor: "#1f7a3d", titulo: t("Parece seguro"),                sub: t("Mesmo assim, confirme pelo aplicativo oficial ou pelo número do verso do cartão.") },
};

const LIMITE = 4000;

export function telaVerificar(raiz) {
  const estado = { aba: "texto", arquivo: null, urlPrevia: null, enviando: false };

  // ---------------- formulário ----------------
  const texto = h("textarea", {
    id: "texto", maxlength: LIMITE, rows: 6, "aria-describedby": "contador",
    placeholder: t("Cole aqui a mensagem que você recebeu no WhatsApp, SMS ou e-mail…"),
  });
  const contador = h("div", { class: "contador", id: "contador" }, `0 / ${LIMITE}`);
  texto.addEventListener("input", () => { contador.textContent = `${texto.value.length} / ${LIMITE}`; atualizarBotao(); });

  const exemplos = h("div", { class: "exemplos" }, h("span", {}, t("Experimente:")),
    EXEMPLOS.map((ex) => h("button", { type: "button", class: "chip", onclick: () => { texto.value = ex.texto; texto.dispatchEvent(new Event("input")); texto.focus(); } }, ex.rotulo)));

  const painelTexto = h("div", { id: "painel-texto", role: "tabpanel", "aria-labelledby": "aba-texto" },
    h("label", { for: "texto", class: "sr-only" }, t("Mensagem recebida")), texto, contador, exemplos);

  const inputArquivo = h("input", { type: "file", accept: "image/*", id: "arquivo", class: "sr-only" });
  const zona = h("label", { for: "arquivo", class: "zona-print" },
    icone("imagem"), h("strong", {}, t("Toque para escolher o print")),
    h("span", {}, t("ou arraste a imagem para cá. Também dá para colar com Ctrl+V.")));
  const previa = h("div", { class: "previa", hidden: true });
  const contexto = h("input", { type: "text", id: "contexto", placeholder: t("Opcional: conte o que aconteceu (ex.: recebi no WhatsApp)") });
  const painelPrint = h("div", { id: "painel-print", role: "tabpanel", "aria-labelledby": "aba-print", hidden: true },
    inputArquivo, zona, previa,
    h("div", { style: "margin-top:.8rem" }, h("label", { for: "contexto", class: "campo" }, t("Quer contar mais alguma coisa?")), contexto));

  const abaTexto = h("button", { type: "button", role: "tab", id: "aba-texto", "aria-selected": "true", "aria-controls": "painel-texto", onclick: () => trocarAba("texto") }, icone("texto"), t("Colar texto"));
  const abaPrint = h("button", { type: "button", role: "tab", id: "aba-print", "aria-selected": "false", "aria-controls": "painel-print", onclick: () => trocarAba("print") }, icone("camera"), t("Mandar print"));

  const enviar = h("button", { type: "submit", class: "botao botao-principal botao-largo botao-gigante", disabled: true }, icone("lupa"), t("Verificar agora"));
  const abas = h("div", { class: "abas", role: "tablist", "aria-label": t("Como você quer mandar a mensagem"), "data-aba": "texto" }, abaTexto, abaPrint);
  const form = h("form", { class: "cartao cartao-destaque", novalidate: true },
    abas,
    painelTexto, painelPrint,
    h("div", { class: "acoes-form" }, enviar));

  function trocarAba(aba) {
    estado.aba = aba;
    abaTexto.setAttribute("aria-selected", String(aba === "texto"));
    abaPrint.setAttribute("aria-selected", String(aba === "print"));
    abas.dataset.aba = aba;
    painelTexto.hidden = aba !== "texto";
    painelPrint.hidden = aba !== "print";
    atualizarBotao();
  }
  function atualizarBotao() {
    enviar.disabled = estado.enviando || (estado.aba === "texto" ? texto.value.trim().length < 3 : !estado.arquivo);
  }

  function usarArquivo(arq) {
    if (!arq || !arq.type.startsWith("image/")) { anunciar(t("Escolha uma imagem (foto ou print).")); return; }
    estado.arquivo = arq;
    if (estado.urlPrevia) URL.revokeObjectURL(estado.urlPrevia);
    estado.urlPrevia = URL.createObjectURL(arq);
    trocar(previa,
      h("img", { src: estado.urlPrevia, alt: t("Prévia do print escolhido") }),
      h("button", { type: "button", class: "botao-mini", onclick: limparArquivo }, t("Trocar imagem")));
    previa.hidden = false; zona.hidden = true;
    atualizarBotao();
    anunciar(t("Imagem escolhida. Agora toque em Verificar agora."));
  }
  function limparArquivo() {
    estado.arquivo = null; inputArquivo.value = "";
    if (estado.urlPrevia) URL.revokeObjectURL(estado.urlPrevia);
    previa.hidden = true; zona.hidden = false; atualizarBotao();
  }
  inputArquivo.addEventListener("change", () => usarArquivo(inputArquivo.files[0]));
  zona.addEventListener("dragover", (e) => { e.preventDefault(); zona.classList.add("arrastando"); });
  zona.addEventListener("dragleave", () => zona.classList.remove("arrastando"));
  zona.addEventListener("drop", (e) => { e.preventDefault(); zona.classList.remove("arrastando"); usarArquivo(e.dataTransfer.files[0]); });
  const aoColar = (e) => {
    const item = [...(e.clipboardData?.items || [])].find((i) => i.type.startsWith("image/"));
    if (item) { trocarAba("print"); usarArquivo(item.getAsFile()); }
  };
  document.addEventListener("paste", aoColar);
  window.addEventListener("hashchange", () => document.removeEventListener("paste", aoColar), { once: true });

  // ---------------- área de resposta ----------------
  const area = h("section", { "aria-live": "polite", class: "pilha", style: "margin-top:1.25rem" });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (enviar.disabled) return;
    estado.enviando = true; atualizarBotao();
    const parar = mostrarCarregando(area, estado.aba === "print");
    area.scrollIntoView({ behavior: "smooth", block: "start" });
    try {
      const res = await chamarApi(estado, texto.value.trim(), contexto.value.trim());
      parar();
      mostrarResultado(area, res, () => { trocar(area); limparArquivo(); texto.value = ""; texto.dispatchEvent(new Event("input")); window.scrollTo({ top: 0, behavior: "smooth" }); texto.focus(); });
    } catch (erro) {
      parar();
      if (erro?.message === "demo-print") {
        mostrarResultado(area, {
          veredito: "nao_consta", tipo_golpe: "nao_se_aplica",
          proximo_passo: t("Nesta versão de demonstração, só o texto é analisado. Copie o texto do print e cole na aba Colar texto."),
          sinais_encontrados: [t("A leitura de prints usa a IA completa, que roda no servidor.")],
          fonte_oficial: t("Febraban — orientação geral"),
        }, () => trocar(area));
        return;
      }
      mostrarResultado(area, {
        veredito: "nao_consta", tipo_golpe: "erro_inferencia",
        proximo_passo: t("Não conseguimos analisar agora. Enquanto isso: NÃO pague, NÃO clique em links e ligue você mesmo para o número do verso do seu cartão."),
        sinais_encontrados: [t("O serviço está instável no momento. Tente de novo em alguns minutos.")],
        fonte_oficial: t("Febraban — orientação geral"),
      }, () => trocar(area));
    } finally {
      estado.enviando = false; atualizarBotao();
    }
  });

  // ---------------- montagem ----------------
  trocar(raiz,
    h("section", { class: "hero hero-centro" },
      h("h1", { class: "revela" }, t("Recebeu uma mensagem estranha?")),
      h("p", { class: "revela" }, t("Mande aqui antes de pagar, clicar ou responder. Em segundos você descobre se é golpe, por quê e o que fazer.")),
      h("div", { class: "selos revela" },
        h("span", { class: "selo" }, icone("check"), t("Grátis para quem tem 60+")),
        h("span", { class: "selo" }, icone("cadeado"), t("Não guardamos sua mensagem")),
        h("span", { class: "selo" }, icone("escudo"), t("Baseado em Febraban e Banco Central")))),
    h("div", { class: "palco" },
      h("div", { class: "janela revela" },
        h("div", { class: "janela-barra" }, icone("lupa"), h("span", {}, t("Verificar mensagem")), h("span", { class: "janela-status" }, h("i", {}), t("Pronto"))),
        form),
      area),
    h("section", { class: "duas" },
      h("div", { class: "cartao spot" },
        h("h2", {}, t("Veja como funciona")),
        h("p", { class: "nota" }, t("Uma mensagem real de golpe, analisada do começo ao fim.")),
        demonstracao()),
      h("div", { class: "cartao spot" },
        h("h2", {}, t("Regras de ouro")),
        h("ul", { class: "dica-lista" },
          dica("cadeado", t("Banco nunca pede senha ou código"), t("Nem por telefone, SMS, e-mail ou WhatsApp.")),
          dica("telefone", t("Desligue e ligue você"), t("Use o número do verso do cartão, nunca o que veio na mensagem.")),
          dica("relogio", t("Pressa é sinal de golpe"), t("\"Urgente\", \"só hoje\", \"sua conta será bloqueada\"…")),
          dica("familia", t("Filho pedindo Pix de número novo?"), t("Ligue no número antigo antes de qualquer coisa."))))),
    h("a", { class: "cartao spot caiu", href: "#/aprender?caiu" },
      h("span", { class: "dica-icone perigo" }, icone("alerta")),
      h("span", {}, h("strong", {}, t("Já caiu em um golpe?")), h("span", { class: "nota" }, t("Veja o passo a passo do que fazer agora"))),
      h("span", { class: "seta", "aria-hidden": "true" }, icone("voltar"))));
}

// Demonstração do topo: uma mensagem chega, é examinada e recebe o veredito.
// Toca uma vez ao abrir a página; o botão de repetir toca de novo.
function demonstracao() {
  const caixa = h("figure", { class: "demo", "aria-label": t("Exemplo: uma mensagem pedindo Pix urgente é identificada como golpe") },
    h("div", { class: "demo-topo" }, h("span", { class: "demo-avatar", "aria-hidden": "true" }, "?"), h("span", {}, t("Número desconhecido, pelo WhatsApp"))),
    h("div", { class: "demo-balao" },
      t("Oi mãe, troquei de número! "), h("mark", {}, t("Preciso de um Pix urgente")), t(" de R$ 1.800 pra pagar uma conta "), h("mark", {}, t("hoje")), ". ", h("mark", {}, t("Não liga")), t(" que estou sem sinal."),
      h("span", { class: "demo-feixe", "aria-hidden": "true" })),
    h("div", { class: "demo-veredito" },
      h("span", { class: "demo-selo", "aria-hidden": "true" }, icone("alerta")),
      h("div", {}, h("strong", {}, t("É golpe")), h("span", {}, t("Golpe do falso parente. Ligue no número antigo.")))),
    h("button", { type: "button", class: "demo-repetir", "aria-label": t("Repetir a demonstração"), onclick: () => tocar() }, icone("voltar")));
  let timer;
  function tocar() {
    caixa.classList.remove("marcou", "rodando");
    void caixa.offsetWidth;
    caixa.classList.add("rodando");
    clearTimeout(timer);
    timer = setTimeout(() => caixa.classList.add("marcou"), 1500);
  }
  // toca quando a demonstração aparece na tela
  const obs = new IntersectionObserver((ent) => { if (ent[0].isIntersecting) { tocar(); obs.disconnect(); } }, { threshold: .5 });
  obs.observe(caixa);
  return caixa;
}

function dica(ic, titulo, texto) {
  return h("li", {}, h("span", { class: "dica-icone" }, icone(ic)), h("div", {}, h("strong", {}, titulo), h("span", {}, texto)));
}

// ---------------- chamada à API ----------------
async function comprimir(arquivo, ladoMax = 1280, qualidade = 0.72) {
  const bitmap = await createImageBitmap(arquivo);
  const escala = Math.min(1, ladoMax / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * escala);
  canvas.height = Math.round(bitmap.height * escala);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((ok) => canvas.toBlob(ok, "image/jpeg", qualidade));
}

async function chamarApi(estado, texto, contexto) {
  if (await emDemo()) {
    await new Promise((ok) => setTimeout(ok, 2400)); // deixa a pessoa ver as etapas da análise
    if (estado.aba === "print") throw new Error("demo-print");
    return analisarLocal(`${texto} ${contexto}`);
  }
  const controle = new AbortController();
  const limite = setTimeout(() => controle.abort(), 170000);
  try {
    let resp;
    if (estado.aba === "print") {
      const dados = new FormData();
      dados.append("foto", await comprimir(estado.arquivo), "print.jpg");
      dados.append("texto_adicional", contexto);
      resp = await fetch("/api/analisar/imagem", { method: "POST", body: dados, signal: controle.signal });
    } else {
      resp = await fetch("/api/analisar/texto", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texto, arquitetura: "agente" }), signal: controle.signal,
      });
    }
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.json();
  } finally {
    clearTimeout(limite);
  }
}

// ---------------- carregando ----------------
function mostrarCarregando(area, ehPrint) {
  const etapas = [
    ...(ehPrint ? [t("Examinando o print")] : [t("Lendo a mensagem")]),
    t("Procurando sinais de golpe"),
    t("Comparando com alertas da Febraban e do Banco Central"),
    t("Escrevendo a resposta em linguagem simples"),
  ];
  const itens = etapas.map((t) => h("li", {}, h("span", { class: "bolinha" }), t));
  const tempo = h("p", { class: "nota" }, "0 s");
  trocar(area, h("div", { class: "cartao carregando", role: "status" },
    h("div", { class: "radar" }, icone("lupa")),
    h("h2", { style: "font-size:1.3rem" }, t("Analisando com cuidado…")),
    h("p", { class: "nota" }, t("Pode levar até 1 minuto. Enquanto isso: não pague, não clique em links e não passe códigos.")),
    h("ol", { class: "passos" }, itens), tempo));
  const marcos = [0, 2500, 6000, 11000];
  const t0 = Date.now();
  const timer = setInterval(() => {
    const dt = Date.now() - t0;
    tempo.textContent = `${Math.round(dt / 1000)} s`;
    itens.forEach((li, i) => {
      const proximo = marcos[i + 1] ?? Infinity;
      li.className = dt >= proximo ? "feito" : dt >= marcos[i] ? "agora" : "";
    });
  }, 250);
  return () => clearInterval(timer);
}

// ---------------- resultado ----------------
function medidor(risco, cor) {
  const r = 52, c = Math.PI * r; // meia-lua
  const valor = s("path", { class: "valor", d: "M12 70 A52 52 0 0 1 116 70", stroke: cor, "stroke-dasharray": c, "stroke-dashoffset": c });
  const svg = s("svg", { class: "medidor", viewBox: "0 0 128 100", role: "img", "aria-label": `Risco ${Math.round(risco * 100)} de 100` },
    s("path", { class: "trilho", d: "M12 70 A52 52 0 0 1 116 70" }), valor,
    s("text", { x: 64, y: 96, "text-anchor": "middle" }, risco > 0.8 ? t("RISCO ALTO") : risco > 0.4 ? t("ATENÇÃO") : t("RISCO BAIXO")));
  requestAnimationFrame(() => requestAnimationFrame(() => valor.setAttribute("stroke-dashoffset", String(c * (1 - risco)))));
  return svg;
}

function mostrarResultado(area, res, aoNova) {
  const v = VEREDITOS[res.veredito] || VEREDITOS.nao_consta;
  const tipo = res.tipo_golpe && !["nao_se_aplica", "erro_inferencia"].includes(res.tipo_golpe) ? nomeDoGolpe(res.tipo_golpe) : null;
  const passo = res.proximo_passo || t("Na dúvida, não pague e ligue para o número do verso do seu cartão.");
  const legivel = (t) => { const x = String(t).replace(/_/g, " ").trim(); return x.charAt(0).toUpperCase() + x.slice(1); };
  const sinais = (res.sinais_encontrados || []).filter(Boolean).slice(0, 8).map(legivel);
  const fraseVoz = t("{titulo} {tipo} {sub} O que fazer agora: {passo}", { titulo: v.titulo, tipo: tipo ? t("Parece ser o golpe: {tipo}.", { tipo }) : "", sub: v.sub, passo });

  sessionStorage.setItem("gz.ultimo", JSON.stringify({ veredito: res.veredito, tipo, passo })); // sem o texto da mensagem

  const cartao = h("article", { class: `cartao resultado ${v.classe}`, tabindex: "-1" },
    h("div", { class: "resultado-topo" },
      medidor(v.risco, v.cor),
      h("div", {},
        h("h2", {}, v.titulo),
        tipo ? h("p", { class: "subtitulo" }, h("strong", {}, t("Tipo: ")), tipo) : null,
        h("p", { class: "subtitulo" }, v.sub))),
    h("div", { class: "resultado-corpo" },
      h("div", { class: "acao-agora" }, icone("alerta"),
        h("div", {}, h("span", { class: "rotulo" }, t("O que fazer agora")), h("p", {}, passo))),
      sinais.length ? h("div", {}, h("h3", {}, t("Por que achamos isso")), h("ul", { class: "sinais" }, sinais.map((x) => h("li", {}, x)))) : null,
      h("div", { class: "fonte-oficial" }, icone("escudo"), h("span", {}, t("Fonte oficial: "), h("strong", {}, res.fonte_oficial || "—"))),
      h("div", { class: "acoes-resultado" },
        h("button", { type: "button", class: "botao botao-claro", onclick: () => falar(fraseVoz) || anunciar(t("Seu navegador não tem leitura em voz alta.")) }, icone("alto_falante"), t("Ouvir")),
        botaoAvisarFamilia({ veredito: res.veredito, tipo, passo }),
        h("button", { type: "button", class: "botao botao-claro", onclick: () => { pararFala(); aoNova(); } }, icone("voltar"), t("Verificar outra"))),
      h("p", { class: "aviso-ia" }, t("O Golpe Zero usa inteligência artificial e pode errar. Ele ajuda, mas não garante 100%: quem decide é você. Na dúvida, confirme sempre pelo canal oficial."))));

  trocar(area, cartao);
  cartao.focus({ preventScroll: true });
  cartao.scrollIntoView({ behavior: "smooth", block: "start" });
  falar(fraseVoz);
}
