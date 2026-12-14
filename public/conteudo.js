// ╔═══════════════════════════════════════════════════════════════════╗
// ║  CONTEÚDO DO SITE — para mudar textos, edite SÓ este arquivo.       ║
// ║  • Todo texto fica entre aspas: "assim"                             ║
// ║  • Aspas DENTRO do texto: use \"  (ex.: "ela disse \"oi\"")          ║
// ║  • Não apague as vírgulas no fim das linhas                         ║
// ║  • Salvou? Abra o index.html no navegador para conferir             ║
// ╚═══════════════════════════════════════════════════════════════════╝

const CONTEUDO = {

  // ── CAPA (o envelope) ───────────────────────────────────────────────
  capa: { titulo: "Pra Kemmy, do nerdasso de ti", dica: "(toca no envelope)" },

  // ── FAIXA QUE CORRE NO TOPO ─────────────────────────────────────────
  faixa: "💗 Kemmy & Vitor · dupla sertaneja · negrões não choram · ibira quem o diga · panela velha faz comida boa · nerdasso de ti · a the best · 🌻",

  // ── TOPO ─────────────────────────────────────────────────────────────
  titulo: "Kemmy & Vitor",
  subtitulo: "Os nossos <b>5 melhores momentos</b>, tirados de mais de 100 mil mensagens.<br>Sim, isso é brega. Sim, foi de propósito. 🌻",

  // ── CONTADORES ──────────────────────────────────────────────────────
  //   desde: "AAAA-MM-DD" -> conta os dias sozinho  |  valor: "texto fixo"
  contadores: [
    { desde: "2026-07-10", legenda: "dias desde o MASP" },
    { desde: "2026-09-04", legenda: "dias desde o mirante" },
    { valor: "~69 mil", legenda: "mensagens trocadas" },
    { valor: "~170", legenda: "\"beijo\" escrito" },
  ],

  // ── OS MOMENTOS ─────────────────────────────────────────────────────
  //   Novo momento: copie um bloco { ... } inteiro e cole onde quiser.
  //   O número de cada um segue a posição na lista.
  //   destaque: true  -> número dourado (top 3)
  //   quem: "ela" (balão rosa) ou "eu" (balão lilás)
  //   foto: "fotos/nome.jpg" -> opcional; coloque a imagem em public/fotos/
  momentos: [
    {
      destaque: true,
      data: "04/09",
      titulo: "O primeiro beijo no mirante do museu",
      lugar: "📍 mirante do Ipiranga",
      resumo: "O momento mais mágico que tivemos.",
      foto: "",
    },
    {
      destaque: true,
      data: "01/11",
      titulo: "O aniversário da Kemily",
      lugar: "📍 piquenique no parque",
      resumo: "Acredito que ali a gente parecia ser 100% um casal bem fofinho.",
      foto: "",
    },
    {
      destaque: true,
      data: "12/10",
      titulo: "A visita ao Aquário de São Paulo",
      lugar: "📍 Aquário de SP",
      resumo: "Foi muito bom conhecer com você, ver suas reações e a sua empolgação comigo.",
      foto: "",
    },
    {
      data: "30/08",
      titulo: "O Museu do Ipiranga",
      lugar: "📍 Museu do Ipiranga",
      resumo: "Quando a gente foi conversar. Querendo ou não, tivemos muitos momentos bons.",
      foto: "",
    },
    {
      data: "19/09",
      titulo: "A ida ao Ibirapuera",
      lugar: "📍 lago do Ibirapuera · 3º encontro",
      resumo: "Vendo o lago foi super romântico e fofo. Acredito que bobeei em não ter te beijado.",
      foto: "",
    },
  ],

  // ── A FOTO QUE AINDA FALTA ──────────────────────────────────────────
  //   Quando tiverem a foto: coloque em public/fotos/ e preencha arquivo
  fotoJuntos: {
    arquivo: "",
    legenda: "nós dois · em breve",
    frase: "\"A gente tem tudo isso na memória... É oq importa!!\" — Kemmy",
  },

  // ── MAPA DOS LUGARES ── ["data", "lugar"] ───────────────────────────
  mapa: [
    ["10/07", "parque perto do MASP"],
    ["30/08", "Museu do Ipiranga"],
    ["04/09", "o mirante enfeitiçado"],
    ["?", "banco do lago do Ibira"],
    ["11/09", "Itaim"],
    ["19/09", "Ibirapuera + Girafas"],
    ["09/10", "Faria Lima"],
    ["12/10", "Aquário"],
    ["01/11", "piquenique"],
    ["07 e 21/11", "cinema"],
    ["sempre", "Chácara Klabin 🚇"],
  ],

  // ── PIADAS INTERNAS ── "nome do botão": "o que aparece ao clicar" ────
  piadas: {
    "nerdasso de ti": "o seu apelido oficial pra mim 🤓",
    "namorada de humanas": "\"guarda essa pra sua futura girlfriend de humanas\"… acabou que ela é você 😏",
    "negrões não choram": "(choram sim, no Ipiranga, de olho marejado)",
    "dupla sertaneja": "Kemily e Vitor, Vitor e Kemily 🎤🎸",
    "sonserino": "sonso = sonserino, segundo a ciência da Kemmy",
    "o carnívoro": "\"a carne não pode cair no prato do carnívoro\" 🥩",
    "o espanhol": "a indireta que te entregou que eu tava interessado",
    "Ibira quem o diga": "sem comentários 🙊",
    "jacaré": "\"quem morde sou eu\" 🐊",
    "urso": "o abraço forte do primeiro dia 🐻",
    "abacaxi": "\"Eu não detesto abacaxi!!\" 🍍",
    "the best": "\"você conheceu a the best\" — conheci mesmo",
    "podcast": "os meus áudios de 8 minutos 🎙️",
    "panela velha": "faz comida boa 🍲",
    "cantadas discretas": "o print que você nunca vai me deixar esquecer 💀",
    "catapimbas": "palavra oficial de declarações sérias",
  },

  // ── MENÇÕES HONROSAS (bilhetinhos) ── ["data", "texto"] ─────────────
  honrosas: [
    ["", "Quando você veio na minha faculdade"],
    ["", "Quando a gente foi naquele hotel"],
    ["", "Todas as vezes que você veio me ver depois do trabalho"],
    ["", "O nosso 1º encontro, quando a gente se conheceu"],
  ],

  // ── FINAL ────────────────────────────────────────────────────────────
  final: {
    titulo: "e a história continua…",
    texto: "obrigado por ser a the best. 🌻",
    botao: "clica se você também gosta de mim",
    botaoDepois: "eu sabia 😌💗",
  },
  rodape: "feito com muito amor e zero vergonha · Vitor · 2026",
};
