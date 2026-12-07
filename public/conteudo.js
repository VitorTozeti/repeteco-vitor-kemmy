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
  subtitulo: "Os nossos <b>10 momentos</b> favoritos, tirados de mais de 100 mil mensagens.<br>Sim, isso é brega. Sim, foi de propósito. 🌻",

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
      data: "sexta, 04/09",
      titulo: "O primeiro beijo no mirante enfeitiçado",
      lugar: "📍 metrô Brigadeiro → mirante do Ipiranga",
      resumo: "Você chegou triste por causa do Espro, eu passei o dia tentando te animar (e errei o caminho). No mirante você deitou a cabeça no meu ombro… e me deu um selinho. Eu virei estátua.",
      fala: "Eu nem lembro a data do meu término. Mas lembro a data do nosso primeiro beijo.",
      quemFalou: "Kemmy, 27/11",
      quem: "ela",
      resto: "Na véspera você ainda falava dos \"mil poréns\". À noite você foi encontrar o pessoal do teatro e não parou de sorrir, contando pra todo mundo. Semanas depois você confessou: \"Eu que te beijei, no dia 04/09\"… e que, depois daquele dia, teve certeza de que gostava de mim. Aquele mirante é enfeitiçado mesmo.",
      foto: "",
    },
    {
      destaque: true,
      data: "27 → 30/08",
      titulo: "Quando o \"fora\" virou \"eu também\"",
      lugar: "📍 WhatsApp com 1% de bateria → Museu do Ipiranga",
      resumo: "Eu tinha me declarado e levado o famoso \"guarda essa pra sua futura girlfriend de humanas\". Numa quinta, com o celular morrendo, você admitiu que tinha ficado paralisada depois da nossa despedida no metrô.",
      fala: "Eu também senti algo, mas que droga, eu não posso ser idiota",
      quemFalou: "Kemmy, 27/08",
      quem: "ela",
      resto: "No sábado a gente trocou as histórias das nossas famílias e percebeu como somos parecidos. No domingo eu acordei às 4h com medo de perder a hora. Passamos o dia no Ipiranga e, na despedida, você me abraçou mais uma vez com os olhos marejados. Você negou (\"negrões não choram\"), mas depois escreveu: \"Eu não me arrependo de nada, Vitor!!! …De ter saído com você.\"",
      foto: "",
    },
    {
      destaque: true,
      data: "domingo, 01/11",
      titulo: "Os seus 20 anos: piquenique, colar e grama",
      lugar: "📍 Chácara Klabin → piquenique no parque",
      resumo: "Eu fiz uma lista de piquenique gigante e você achou exagero (e quis rachar, claro). Teve o colar que você adivinhou antes da hora, você de vestido azul, e o melhor momento: nós dois deitados na grama.",
      fala: "Sempre que eu usar aquele vestido azul, vou lembrar de você",
      quemFalou: "Kemmy, 12/11",
      quem: "ela",
      resto: "Na véspera você lembrou: \"Lembra de quando eu não parei de falar na primeira vez que a gente se beijou? E você me beijou.\" Depois do dia você me chamou de atencioso e cuidadoso. E no cinema de 21/11 você foi com o colar. 🥹",
      foto: "",
    },
    {
      destaque: false,
      data: "segunda, 12/10 (feriado)",
      titulo: "Show sertanejo Kemmy & Vitor no Aquário",
      lugar: "📍 Alto do Ipiranga → Aquário de SP",
      resumo: "O museu estava fechado, então a gente improvisou o aquário. Foi o nosso primeiro dia inteiro juntos: lontras, você insistindo em rachar o almoço e abraço atrás de abraço.",
      fala: "Cara eu TO APAIXONADO KKKKKK / Por ti",
      quemFalou: "Vitor, 12/10",
      quem: "eu",
      resto: "Na véspera você contou que o seu pai tinha te dado um \"bolo\"… e eu entendi que era bolo de comer. À noite você escreveu: \"já tô sentindo falta de te abraçar. Te abracei tanto, pq sabia que ia ficar sentindo falta disso.\"",
      foto: "",
    },
    {
      destaque: false,
      data: "domingo, 29/11",
      titulo: "O domingo do papel",
      lugar: "📍 Chácara Klabin",
      resumo: "A semana inteira contando os dias. Meu metrô ficou lento e você me esperou \"perto do banheiro\". Eu te entreguei um papel com tudo que eu sinto, e tudo nele é verdade.",
      fala: "Queria que o dia fosse mais longo, só pra mim poder ficar mais tempo contigo",
      quemFalou: "Kemmy, 29/11",
      quem: "ela",
      resto: "Quando eu perguntei o que você sente por mim, veio: \"eu me sinto acolhida por você, me sinto ouvida e vista\". E aí eu falei que você pisca com sutileza, tipo um ease in num slide. (Bônus: minha mãe cheirou minha boca achando que eu tava bêbado, e um teclado caiu do nada no meu pé no ônibus.)",
      foto: "",
    },
    {
      destaque: false,
      data: "sexta, 11/09",
      titulo: "\"Não quero largar a mão desse menino\"",
      lugar: "📍 Itaim, perto do meu trabalho",
      resumo: "Eu com o ombro deslocado e o seu chaveiro de girassol na carteira; você saindo do Espro com o pão de mel que prometeu. Teve beijos, e um beijo no metrô sem aviso prévio.",
      fala: "não quero largar a mão desse menino nunca mais",
      quemFalou: "Kemmy, 11/09",
      quem: "ela",
      resto: "À noite você contou dos medos, de estar indo rápido e do término que ainda não estava resolvido, e disse que eu deveria conhecer outras pessoas. Eu disse que não queria, que esperar vale a pena. Você respondeu: \"ninguém nunca me beijou desse jeito… com tanto carinho e também respeito\". Combinamos ir sem pressa.",
      foto: "",
    },
    {
      destaque: false,
      data: "sexta, 09/10",
      titulo: "\"Fica parado em frente à empresa\"",
      lugar: "📍 Faria Lima → metrô",
      resumo: "Você saiu do Espro e pegou um Uber só pra não me deixar esperando. Foi 1h30 juntos, e no meio disso escapou o primeiro \"te amo\", o famoso \"ti love\".",
      fala: "fiquei nervosa, feliz e ao mesmo tempo tipo: 'mdssss, será que ele tá falando sério?'",
      quemFalou: "Kemmy, 10/10",
      quem: "ela",
      resto: "Na madrugada anterior você teve medo e pensou em recuar, mas disse: \"Quando eu te vejo pessoalmente esqueço tudo.\" E sim, era sério. O \"eu te amo\" com todas as letras veio no cinema de 07/11, quando você me beijou tanto que eu esqueci o discurso que tinha preparado.",
      foto: "",
    },
    {
      destaque: false,
      data: "14 → 15/11",
      titulo: "A tempestade, e a gente não soltou a mão",
      lugar: "📍 véspera do seu ENEM",
      resumo: "Um dia pesado em casa, você chorando no banheiro e me pedindo pra me afastar \"pra me proteger de você\". Eu não aceitei.",
      fala: "seu abraço me deixaria totalmente 'recarregada'",
      quemFalou: "Kemmy, 15/11",
      quem: "ela",
      resto: "Você disse que era uma crise de ansiedade, pediu desculpas e agradeceu a paciência. No dia seguinte, ainda com vergonha, ouviu de mim: \"vou estar ali, na plateia… aplaudindo vc a cada metro percorrido\". E você fechou com: \"Panela velha faz comida boa.\" 🍲",
      foto: "",
    },
    {
      destaque: false,
      data: "25 → 26/10",
      titulo: "A primeira briga e o \"é claro que eu quero\"",
      lugar: "📍 WhatsApp, você no ônibus",
      resumo: "A eleição virou o nosso medo, a tal teoria do abacaxi. Você segurando o choro no ônibus, eu mandando um textão dizendo que vejo futuro com você.",
      fala: "vc quer tar comigo? — É claro que eu quero",
      quemFalou: "Vitor & Kemmy, 26/10",
      quem: "ela",
      resto: "Você tinha dito antes: \"O amor é uma construção.\" Depois da paz, você confessou que dormiu pra fugir dos pensamentos, e eu que comi um pote inteiro de sorvete gripado. Na mesma noite a gente falou de Hora de Aventura, Lego e Barbie, e você disse: \"Eu me sinto feliz 'o tempo todo' quando eu tô contigo.\"",
      foto: "",
    },
    {
      destaque: false,
      data: "21 → 22/11",
      titulo: "Cinema, colar e a foto que falta",
      lugar: "📍 Chácara Klabin → cinema",
      resumo: "Você perdeu o metrô correndo na escada e eu esperei. No filme eu comentei tudo e roí as unhas. Teve beijo no cinema e no metrô, e um \"te amo\" no seu ouvido mais de duas vezes.",
      fala: "você me passa a sensação de segurança",
      quemFalou: "Kemmy, 24/11",
      quem: "ela",
      resto: "No dia seguinte eu contei que estava lendo as nossas mais de 100 mil mensagens, e a gente percebeu que nunca tirou uma foto juntos. Você disse que queria \"passar 1 dia inteiro contigo literalmente\". Este site nasceu daí. 💌",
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
    ["02–03/09", "Eu humilhado no Espro, e você de escudo: \"Você não deve (nunca) abaixar a cabeça pra ninguém\""],
    ["13/09", "\"O sentimento tá ficando sério\", e você prometeu me escrever uma carta"],
    ["19/09", "Ibira e Girafas. \"Não somos namorados, mas também não somos apenas amigos\""],
    ["25/09", "Eu triste do nada, e você: \"Eu te acho muito foda!\""],
    ["01/10", "\"Você cuida de mim silenciosamente, garoto\""],
    ["18/10", "Você dormiu dois dias com o meu suéter até o cheiro sumir"],
    ["20/10", "Eu tartaruga de ponta-cabeça, e você: \"não vou sossegar até você ficar bem\""],
    ["24/10", "\"Eu provavelmente choraria muito se você me pedisse em namoro\""],
    ["11/11", "\"Tá me pedindo em namoro pelo wpp!\", e você mais inclinada pro sim"],
    ["16/11", "O dia do vazamento: você virou o meu ponto seguro"],
    ["27/11", "\"Eu também namoraria você\""],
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
