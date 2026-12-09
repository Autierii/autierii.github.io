// Fala com o servidor do Golpe Zero. Quando ele não existe (ex.: GitHub Pages),
// entra em modo demonstração: a análise de texto roda aqui no navegador, com
// regras baseadas nos alertas da Febraban e do Banco Central. Nada sai do aparelho.
import { LANG } from "./i18n.js";

const EN = LANG === "en";
let checagem = null;

/** true quando não há servidor e o app roda em modo demonstração. */
export function emDemo() {
  if (!checagem) {
    checagem = (async () => {
      if (/github\.io$/.test(location.hostname)) return true;
      try {
        const ctl = new AbortController();
        const t = setTimeout(() => ctl.abort(), 3000);
        const r = await fetch("/api/health", { cache: "no-store", signal: ctl.signal });
        clearTimeout(t);
        return !(r.ok && (r.headers.get("content-type") || "").includes("json"));
      } catch { return true; }
    })();
  }
  return checagem;
}

const sem = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

// Cada regra: padrões (em texto sem acento), tipo, sinais e orientação.
const REGRAS = [
  { tipo: "falso_parente", peso: 3,
    p: [/troquei (de )?numero|numero novo|meu (celular|telefone) (quebrou|caiu)|new number|changed my number|phone broke/],
    extra: [/\b(mae|pai|vo|vovo|tia|filh|mom|dad|grandma)\b/, /pix|transfer|deposit|send me|manda|faz(er)? um/],
    sinais: [["troca de número", "new phone number"], ["pede dinheiro com pressa", "rushed request for money"]],
    passo: ["Não faça o Pix. Ligue para o número ANTIGO da pessoa ou faça uma pergunta que só ela sabe.", "Don't send the money. Call the person's OLD number or ask something only they would know."],
    fonte: ["Febraban — golpe do falso parente", "Febraban (Brazilian Banking Federation): fake relative scam"] },
  { tipo: "falsa_central", peso: 3,
    p: [/central (de )?(seguranca|atendimento)|security (center|team)|seu banco|your bank|compra suspeita|suspicious (purchase|access)|acesso suspeito/],
    extra: [/codigo|senha|token|conta segura|safe account|code|password|instal/],
    sinais: [["fala em nome do banco", "claims to be your bank"], ["pede código, senha ou transferência", "asks for a code, password or transfer"]],
    passo: ["Desligue. Ligue você mesmo para o número do verso do cartão. Banco nunca pede senha nem código.", "Hang up. Call the number on the back of your card yourself. Banks never ask for passwords or codes."],
    fonte: ["Banco Central — golpe da falsa central", "Central Bank of Brazil: fake call center scam"] },
  { tipo: "falsa_entrega", peso: 2,
    p: [/encomenda|correios|entrega|package|delivery|post office/],
    extra: [/taxa|fee|retid|on hold|liberar|release/],
    sinais: [["cobra taxa para liberar entrega", "charges a fee to release a delivery"]],
    passo: ["Não pague a taxa. Confira o rastreio só no site oficial dos Correios ou da loja.", "Don't pay the fee. Check tracking only on the official carrier or store website."],
    fonte: ["CERT.br — mensagens falsas de entrega", "CERT.br: fake delivery messages"] },
  { tipo: "falso_emprestimo", peso: 2,
    p: [/emprestimo|credito aprovado|loan|credit approved/],
    extra: [/taxa|fee|antecipad|upfront|liberacao|release/],
    sinais: [["cobra antes de liberar o dinheiro", "asks for payment before releasing money"]],
    passo: ["Não pague nada. Empréstimo de verdade não cobra taxa antecipada.", "Don't pay anything. Real loans don't charge upfront fees."],
    fonte: ["Procon-SP — falso empréstimo", "São Paulo consumer agency (Procon-SP): fake loans"] },
  { tipo: "falso_advogado", peso: 2,
    p: [/processo|advogad|lawsuit|lawyer|custas|court fee/],
    extra: [/pix|pague|pay|liberar|release/],
    sinais: [["pede pagamento para liberar processo", "asks for payment to release a court award"]],
    passo: ["Ligue para o seu advogado no número que você já tinha e confira no site do tribunal.", "Call your lawyer on the number you already had and check the court's website."],
    fonte: ["OAB — alerta sobre o golpe do falso advogado", "Brazilian Bar Association: fake lawyer alert"] },
  { tipo: "phishing", peso: 2,
    p: [/https?:\/\/|bit\.ly|www\.|\.com\b|\.net\b|link/],
    extra: [/bloquead|suspens|cancelad|regulariz|atualiz|blocked|suspended|update|verify|confirme seus dados/],
    sinais: [["link com ameaça de bloqueio", "link with a threat of blocking"]],
    passo: ["Não clique no link. Abra o aplicativo oficial ou digite o endereço do site você mesmo.", "Don't click the link. Open the official app or type the website address yourself."],
    fonte: ["CERT.br — cartilha de segurança: phishing", "CERT.br: phishing security guide"] },
  { tipo: "preco_muito_baixo", peso: 1,
    p: [/so hoje|today only|imperdivel|por apenas|\bpor r\$ ?\d/],
    extra: [/pix|pague|pay/],
    sinais: [["oferta boa demais", "deal that's too good"]],
    passo: ["Desconfie. Compre só em lojas conhecidas e nunca pague adiantado por Pix a desconhecidos.", "Be wary. Buy only from known stores and never pay strangers upfront."],
    fonte: ["Procon-SP — compras seguras", "Procon-SP: safe shopping"] },
];

const GERAIS = [
  [/https?:\/\/|bit\.ly|\.com\b|www\./, ["link na mensagem", "link in the message"], 1, "phishing"],
  [/urgente|urgent|hoje|today|24 ?h|imediat|agora|right now/, ["pressa ou prazo curto", "urgency or short deadline"], 1],
  [/bloquead|suspens|cancelad|blocked|suspended/, ["ameaça de bloqueio", "threat of blocking"], 1, "phishing"],
  [/pix|transfer|deposit/, ["pedido de Pix ou transferência", "request for a Pix or transfer"], 1],
  [/nao (me )?liga|nao ligue|don.?t call|sem sinal|no signal/, ["pede para não ligar", "asks you not to call"], 2],
  [/senha|codigo|password|code|token/, ["pede senha ou código", "asks for a password or code"], 2],
];

export function analisarLocal(texto) {
  const tx = sem(texto);
  const i = EN ? 1 : 0;
  let melhor = null, pontos = 0;
  const sinais = [];
  for (const r of REGRAS) {
    if (!r.p.some((re) => re.test(tx))) continue;
    const extras = r.extra.filter((re) => re.test(tx)).length;
    if (!extras) continue; // o assunto sozinho não basta: precisa do pedido típico do golpe
    const forca = r.peso + extras;
    if (!melhor || forca > melhor.forca) melhor = { ...r, forca };
  }
  let tipoGeral = null;
  for (const [re, sinal, peso, tipo] of GERAIS) {
    if (re.test(tx)) { sinais.push(sinal[i]); pontos += peso; if (tipo && !tipoGeral) tipoGeral = tipo; }
  }
  if (melhor) { pontos += melhor.forca; sinais.unshift(...melhor.sinais.map((s) => s[i])); }
  const unicos = [...new Set(sinais)];

  if (melhor && pontos >= 4) {
    return { veredito: "golpe", tipo_golpe: melhor.tipo, proximo_passo: melhor.passo[i], sinais_encontrados: unicos, fonte_oficial: melhor.fonte[i] };
  }
  if (pontos >= 3) {
    return { veredito: "suspeito", tipo_golpe: melhor?.tipo || tipoGeral || "engenharia_social", sinais_encontrados: unicos,
      proximo_passo: EN ? "Don't pay, click or reply. Confirm through the official channel first." : "Não pague, não clique e não responda. Confirme antes pelo canal oficial.",
      fonte_oficial: EN ? "Febraban: general guidance" : "Febraban — orientação geral" };
  }
  if (pontos >= 1) {
    return { veredito: "nao_consta", tipo_golpe: "nao_se_aplica", sinais_encontrados: unicos,
      proximo_passo: EN ? "If it involves money or personal data, confirm through the official app or the number on your card." : "Se envolver dinheiro ou dados, confirme pelo app oficial ou pelo número do seu cartão.",
      fonte_oficial: EN ? "Febraban: general guidance" : "Febraban — orientação geral" };
  }
  return { veredito: "legitimo", tipo_golpe: "nao_se_aplica",
    sinais_encontrados: EN ? ["doesn't ask for money", "no link", "no password or code request"] : ["não pede dinheiro", "não tem link", "não pede senha nem código"],
    proximo_passo: EN ? "No scam signs found. If it ever asks for money, check again." : "Nenhum sinal de golpe. Se depois pedirem dinheiro, verifique de novo.",
    fonte_oficial: EN ? "Central Bank of Brazil: general guidance" : "Banco Central — orientações gerais" };
}

