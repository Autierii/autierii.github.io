import { LANG } from "./i18n.js";
const EN = LANG === "en";
// Conteúdo editorial do Golpe Zero (linguagem simples, baseado em Febraban,
// Banco Central, CERT.br e Procon-SP). Mensagens de exemplo são FICTÍCIAS.

const EXEMPLOS_PT = [
  { rotulo: "Filho com número novo", texto: "Oi mãe, troquei de número, salva esse. Preciso pagar uma conta urgente hoje, consegue me fazer um Pix de R$ 1.450? Amanhã te devolvo." },
  { rotulo: "Central do banco", texto: "Aqui é da central de segurança do seu banco. Identificamos uma compra suspeita de R$ 2.300. Para cancelar, informe o código que chegou por SMS." },
  { rotulo: "Entrega retida", texto: "Correios: sua encomenda está retida. Pague a taxa de R$ 9,90 para liberar a entrega em até 24h: http://bit.ly/libera-encomenda" },
  { rotulo: "Receita de bolo", texto: "Receita de bolo de fubá: 3 ovos, 2 xícaras de fubá, 1 de açúcar e 1 de leite. Forno a 180 graus por 40 minutos." },
];

const NOMES_PT = {
  falso_whatsapp: "Falso parente / WhatsApp clonado",
  falsa_central: "Falsa central do banco",
  falsa_central_atendimento: "Falsa central do banco",
  falso_motoboy: "Falso motoboy (busca de cartão)",
  phishing: "Link falso (phishing)",
  falso_boleto: "Boleto falso",
  falso_emprestimo: "Falso empréstimo",
  falso_advogado: "Falso advogado",
  pix_errado_comprovante_falso: "Pix errado / comprovante falso",
  maquininha_quebrada_presente: "Maquininha quebrada / falso presente",
  med_pix: "Golpe com Pix",
  engenharia_social: "Engenharia social (manipulação)",
  preco_muito_baixo: "Oferta boa demais",
};

export function nomeDoGolpe(tipo) {
  if (!tipo) return null;
  const chave = String(tipo).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const NOMES = EN ? NOMES_EN : NOMES_PT;
  if (NOMES[chave]) return NOMES[chave];
  const t = chave.replace(/_/g, " ").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}

const GOLPES_PT = [
  { emoji: "👨‍👩‍👧", nome: "Falso parente (WhatsApp)", exemplo: "“Oi mãe, troquei de número. Preciso de um Pix urgente…”",
    sinal: "Número desconhecido, foto de um familiar e pedido de dinheiro com pressa.",
    acao: "Ligue para o número ANTIGO da pessoa ou faça uma pergunta que só ela sabe. Não faça o Pix." },
  { emoji: "🏦", nome: "Falsa central do banco", exemplo: "“Aqui é do seu banco, houve uma compra suspeita. Informe o código…”",
    sinal: "Pedem senha, código do SMS, que você instale um aplicativo ou faça um Pix “de segurança”.",
    acao: "Desligue. Ligue você mesmo para o número do verso do cartão. Banco nunca pede senha nem código." },
  { emoji: "🛵", nome: "Falso motoboy", exemplo: "“Seu cartão foi clonado, um portador vai buscar ele na sua casa.”",
    sinal: "Alguém quer buscar seu cartão em casa, mesmo que “cortado”.",
    acao: "Nunca entregue cartão a ninguém. Banco não busca cartão na casa do cliente." },
  { emoji: "🔗", nome: "Link falso (phishing)", exemplo: "“Sua conta será bloqueada hoje. Atualize seus dados no link.”",
    sinal: "Link encurtado ou estranho, ameaça de bloqueio, erro de português.",
    acao: "Não clique. Abra o aplicativo oficial do banco ou digite o endereço do site você mesmo." },
  { emoji: "🧾", nome: "Boleto falso", exemplo: "“Segue a segunda via com desconto, vence hoje.”",
    sinal: "Boleto que chega sem você pedir; o nome do beneficiário não é da empresa.",
    acao: "Antes de pagar, confira no app do banco o nome de quem vai receber." },
  { emoji: "💰", nome: "Falso empréstimo", exemplo: "“Crédito aprovado sem consulta! Só pague a taxa de liberação.”",
    sinal: "Pedem pagamento ANTES de liberar o dinheiro.",
    acao: "Empréstimo de verdade não cobra taxa antecipada. Não pague nada." },
  { emoji: "⚖️", nome: "Falso advogado", exemplo: "“Seu processo foi ganho, pague as custas para receber.”",
    sinal: "Usam seu nome e o número do processo, mas pedem Pix para liberar o valor.",
    acao: "Ligue para o seu advogado no número que você já tinha. Confira no site do tribunal." },
  { emoji: "📟", nome: "Maquininha quebrada", exemplo: "Entregador diz que o visor está quebrado e você não vê o valor.",
    sinal: "Visor escondido ou danificado, pressa para você digitar a senha.",
    acao: "Só digite a senha vendo o valor. Confira o valor antes de confirmar." },
];

const CAI_NO_GOLPE_PT = [
  "Ligue AGORA para o seu banco pelo número do verso do cartão ou pelo aplicativo e conte o que aconteceu.",
  "Se foi Pix, peça ao banco para abrir o MED (Mecanismo Especial de Devolução) do Banco Central. Quanto antes, maior a chance de recuperar.",
  "Troque suas senhas e bloqueie o cartão, se você passou dados dele.",
  "Registre um boletim de ocorrência. Em SP dá para fazer pela internet, na Delegacia Eletrônica da Polícia Civil.",
  "Avise sua família e conte o que aconteceu: golpe não é vergonha, e falar ajuda a proteger outras pessoas.",
];

// Mensagens FICTÍCIAS para treino.
const QUIZ_PT = [
  { remetente: "+55 11 9xxxx-1234", msg: "Pai, meu celular quebrou, esse é meu número novo. Me faz um Pix de R$ 800? É urgente.", golpe: true,
    porque: "Número novo + pedido de dinheiro com pressa = golpe do falso parente. Ligue no número antigo." },
  { remetente: "Banco (SMS)", msg: "Compra aprovada: R$ 54,90 em PADARIA SAO JOSE. Se não reconhece, ligue para o número no verso do seu cartão.", golpe: false,
    porque: "É só um aviso: não tem link, não pede código e manda ligar no número do SEU cartão." },
  { remetente: "Central de Segurança", msg: "Detectamos acesso suspeito. Para proteger sua conta, transfira o saldo para a conta segura informada.", golpe: true,
    porque: "Não existe “conta segura”. Banco nunca pede para você transferir dinheiro para se proteger." },
  { remetente: "Farmácia (WhatsApp oficial)", msg: "Seu pedido nº 4521 saiu para entrega e chega hoje até as 18h.", golpe: false,
    porque: "Informa um pedido que você fez e não pede pagamento, senha nem clique em link." },
  { remetente: "INSS", msg: "Seu benefício será suspenso. Regularize em 24h no link: inss-beneficio-regulariza.com", golpe: true,
    porque: "Ameaça + prazo curto + link estranho. O INSS usa o app e o site oficial Meu INSS." },
  { remetente: "Entregador na porta", msg: "A maquininha está com o visor quebrado, pode digitar a senha que eu confirmo o valor.", golpe: true,
    porque: "Nunca digite a senha sem ver o valor na tela." },
  { remetente: "Filha (número que você já tem salvo)", msg: "Mãe, chego aí às 19h pro jantar, quer que eu leve pão?", golpe: false,
    porque: "Número conhecido, nenhum pedido de dinheiro ou dado. Mensagem normal do dia a dia." },
  { remetente: "Loja Oficial", msg: "Celular de R$ 5.000 por R$ 499 só hoje! Pague no Pix para garantir.", golpe: true,
    porque: "Preço bom demais + pressa + Pix antecipado = golpe da oferta falsa." },
];

// Números com fonte (painel). Valores conferidos nas fontes citadas.
const DADOS_PT = {
  brasil: {
    estelionatos2025: 2261055,
    crescimentoDesde2018: 429.8,
    vitimas2025: 26300000,
    percentualPopulacao: 15.8,
    porHora: 258,
    fonte: "20º Anuário Brasileiro de Segurança Pública (FBSP, 2026)",
  },
  sp: {
    populacao: 44411238,
    idosos: 7650568,
    capitalPopulacao: 11451999,
    capitalIdosos: 2023060,
    faixas: [
      ["60–64", 2365382], ["65–69", 1900681], ["70–74", 1403952], ["75–79", 913197],
      ["80–84", 577843], ["85–89", 313739], ["90–94", 135807], ["95–99", 34872], ["100+", 5095],
    ],
    fonte: "IBGE, Censo 2022 (SIDRA, tabela 9514)",
  },
  base: [
    ["Pix e devolução (MED)", 19], ["Prevenção a fraudes", 18], ["Manipulação (engenharia social)", 15],
    ["Link falso (phishing)", 13], ["Falso parente (WhatsApp)", 10], ["O que fazer se cair", 8],
    ["Pix errado / comprovante falso", 6], ["Maquininha quebrada", 6], ["Falso advogado", 6],
    ["Falso empréstimo", 5], ["Boleto falso", 5], ["Falsa central", 4],
  ],
};

// ---------------- English ----------------
// Same content for visitors outside Brazil. Pix is Brazil's instant payment system.
const EXEMPLOS_EN = [
  { rotulo: "Child with a new number", texto: "Hi mom, I changed my number, save this one. I need to pay an urgent bill today, can you send me R$ 1,450 by Pix? I'll pay you back tomorrow." },
  { rotulo: "Bank call center", texto: "This is your bank's security center. We detected a suspicious purchase of R$ 2,300. To cancel it, tell us the code we just sent you by text." },
  { rotulo: "Package on hold", texto: "Post office: your package is on hold. Pay the R$ 9.90 fee to release delivery within 24h: http://bit.ly/release-package" },
  { rotulo: "Cake recipe", texto: "Cornmeal cake recipe: 3 eggs, 2 cups of cornmeal, 1 of sugar and 1 of milk. Bake at 180 degrees for 40 minutes." },
];

const NOMES_EN = {
  falso_whatsapp: "Fake relative / cloned WhatsApp",
  falso_parente: "Fake relative / cloned WhatsApp",
  falsa_central: "Fake bank call center",
  falsa_central_atendimento: "Fake bank call center",
  falso_motoboy: "Fake courier (card pickup)",
  phishing: "Fake link (phishing)",
  falso_boleto: "Fake bill (boleto)",
  falso_emprestimo: "Fake loan",
  falso_advogado: "Fake lawyer",
  pix_errado_comprovante_falso: "Wrong Pix / fake receipt",
  maquininha_quebrada_presente: "Broken card machine / fake gift",
  med_pix: "Pix payment scam",
  engenharia_social: "Social engineering (manipulation)",
  preco_muito_baixo: "Too-good-to-be-true deal",
  falsa_entrega: "Fake delivery fee",
};
NOMES_PT.falso_parente = "Falso parente / WhatsApp clonado";
NOMES_PT.falsa_entrega = "Falsa taxa de entrega";

const GOLPES_EN = [
  { emoji: "", nome: "Fake relative (WhatsApp)", exemplo: "“Hi mom, I got a new number. I need money urgently…”",
    sinal: "Unknown number, a family member's photo and a rushed request for money.",
    acao: "Call the person's OLD number or ask something only they would know. Don't send the money." },
  { emoji: "", nome: "Fake bank call center", exemplo: "“This is your bank, there was a suspicious purchase. Tell us the code…”",
    sinal: "They ask for your password, the text-message code, to install an app or to make a “safety” transfer.",
    acao: "Hang up. Call the number on the back of your card yourself. Banks never ask for passwords or codes." },
  { emoji: "", nome: "Fake courier", exemplo: "“Your card was cloned, a courier will pick it up at your home.”",
    sinal: "Someone wants to collect your card at home, even if it's “cut in half”.",
    acao: "Never hand your card to anyone. Banks don't pick up cards from customers' homes." },
  { emoji: "", nome: "Fake link (phishing)", exemplo: "“Your account will be blocked today. Update your details at the link.”",
    sinal: "Shortened or odd link, threat of blocking, spelling mistakes.",
    acao: "Don't click. Open your bank's official app or type the website address yourself." },
  { emoji: "", nome: "Fake bill (boleto)", exemplo: "“Here's a copy of your bill with a discount, due today.”",
    sinal: "A bill you didn't ask for; the payee name isn't the company's.",
    acao: "Before paying, check the payee name in your bank's app." },
  { emoji: "", nome: "Fake loan", exemplo: "“Credit approved, no checks! Just pay the release fee.”",
    sinal: "They ask for payment BEFORE releasing the money.",
    acao: "Real loans don't charge upfront fees. Don't pay anything." },
  { emoji: "", nome: "Fake lawyer", exemplo: "“You won your lawsuit, pay the court fees to receive it.”",
    sinal: "They use your name and case number, but ask for a transfer to release the money.",
    acao: "Call your lawyer on the number you already had. Check the court's website." },
  { emoji: "", nome: "Broken card machine", exemplo: "A delivery person says the screen is broken and you can't see the amount.",
    sinal: "Hidden or damaged screen, pressure to type your PIN.",
    acao: "Only type your PIN when you can see the amount. Check it before confirming." },
];

const CAI_NO_GOLPE_EN = [
  "Call your bank NOW using the number on the back of your card or the app, and tell them what happened.",
  "If it was a Pix transfer, ask the bank to open a MED (the Central Bank's special refund mechanism). The sooner, the better the chance of recovery.",
  "Change your passwords and block your card if you shared its details.",
  "File a police report. In São Paulo you can do it online at the Civil Police's electronic station.",
  "Tell your family what happened: falling for a scam is nothing to be ashamed of, and talking about it protects others.",
];

const QUIZ_EN = [
  { remetente: "+55 11 9xxxx-1234", msg: "Dad, my phone broke, this is my new number. Can you send me R$ 800 by Pix? It's urgent.", golpe: true,
    porque: "New number + rushed request for money = fake relative scam. Call their old number." },
  { remetente: "Bank (text)", msg: "Purchase approved: R$ 54.90 at SAO JOSE BAKERY. If you don't recognize it, call the number on the back of your card.", golpe: false,
    porque: "It's just a notice: no link, no code request, and it tells you to call the number on YOUR card." },
  { remetente: "Security Center", msg: "We detected suspicious access. To protect your account, transfer your balance to the safe account below.", golpe: true,
    porque: "There's no such thing as a “safe account”. Banks never ask you to move money to protect it." },
  { remetente: "Pharmacy (official WhatsApp)", msg: "Your order #4521 is out for delivery and will arrive today by 6 pm.", golpe: false,
    porque: "It's about an order you placed and asks for no payment, password or link click." },
  { remetente: "INSS (social security)", msg: "Your benefit will be suspended. Fix it within 24h at: inss-benefit-update.com", golpe: true,
    porque: "Threat + short deadline + odd link. Social security uses its official app and website." },
  { remetente: "Delivery person at the door", msg: "The card machine screen is broken, just type your PIN and I'll confirm the amount.", golpe: true,
    porque: "Never type your PIN without seeing the amount on the screen." },
  { remetente: "Daughter (number you already have saved)", msg: "Mom, I'll be there at 7 for dinner, want me to bring bread?", golpe: false,
    porque: "Known number, no request for money or data. A normal everyday message." },
  { remetente: "Official Store", msg: "R$ 5,000 phone for R$ 499, today only! Pay by Pix to secure it.", golpe: true,
    porque: "Too good to be true + rush + upfront payment = fake deal scam." },
];

const DADOS_EN = {
  ...DADOS_PT,
  brasil: { ...DADOS_PT.brasil, fonte: "20th Brazilian Public Security Yearbook (FBSP, 2026)" },
  sp: { ...DADOS_PT.sp, fonte: "IBGE (Brazil's census bureau), 2022 Census (SIDRA, table 9514)" },
  base: [
    ["Pix and refunds (MED)", 19], ["Fraud prevention", 18], ["Manipulation (social engineering)", 15],
    ["Fake link (phishing)", 13], ["Fake relative (WhatsApp)", 10], ["What to do if you fall for it", 8],
    ["Wrong Pix / fake receipt", 6], ["Broken card machine", 6], ["Fake lawyer", 6],
    ["Fake loan", 5], ["Fake bill", 5], ["Fake call center", 4],
  ],
};

export const EXEMPLOS = EN ? EXEMPLOS_EN : EXEMPLOS_PT;
export const GOLPES = EN ? GOLPES_EN : GOLPES_PT;
export const CAI_NO_GOLPE = EN ? CAI_NO_GOLPE_EN : CAI_NO_GOLPE_PT;
export const QUIZ = EN ? QUIZ_EN : QUIZ_PT;
export const DADOS = EN ? DADOS_EN : DADOS_PT;
