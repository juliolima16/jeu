// ============================================================
// JOGO: Estação Poliglota
// Capa, 5 vidas totais (perde 1 por erro), sorteio e portal
// ============================================================

const MAX_VIDAS = 5;

// Configurações de cada nível de dificuldade
const CONFIG_DIFICULDADES = {
  facil: {
    rotulo: "🌱 Fácil",
    metaMinima: 6,
    mostrarCartoesDica: true,
    mostrarDicaNaQuestao: true,
    descricaoInicio: "🎯 Nível Fácil: meta de <strong>6 de 10</strong> acertos + dicas extras (5 vidas no total!)."
  },
  medio: {
    rotulo: "✈️ Médio",
    metaMinima: 7,
    mostrarCartoesDica: true,
    mostrarDicaNaQuestao: false,
    descricaoInicio: "🎯 Nível Médio: acerte pelo menos <strong>7 de 10</strong> desafios (5 vidas no total!)."
  },
  dificil: {
    rotulo: "🔥 Difícil",
    metaMinima: 9,
    mostrarCartoesDica: false,
    mostrarDicaNaQuestao: false,
    descricaoInicio: "🎯 Nível Difícil: meta de <strong>9 de 10</strong> acertos, sem dicas e 5 vidas no total!"
  }
};

// Banco ampliado de conteúdos separados por idioma (Inglês e Francês)
const CONTEUDO_IDIOMAS = {
  en: {
    nome: "Inglês",
    destino: "Londres / Nova York",
    dicas: {
      1: {
        etapa: "📚 Etapa 1: Sala de Aula (Fases 1 a 3)",
        titulo: "Verbo 'To Be' e Saudações",
        texto: "Em inglês, usamos 'am' com 'I' (eu), 'is' para ele/ela (he/she/it) e 'are' para você/nós/eles (you/we/they).",
        exemplo: "Exemplo: I am a student. (Eu sou um estudante.) / She is happy. (Ela está feliz.)"
      },
      4: {
        etapa: "🪧 Etapa 2: Placas na Rua (Fases 4 a 7)",
        titulo: "Palavras do Dia a Dia e Ações",
        texto: "Muitas placas usam verbos diretos no imperativo (sem 'to') ou substantivos simples para indicar lugares e avisos.",
        exemplo: "Exemplo: Push (Empurre) / Exit (Saída) / Ticket office (Bilheteria)."
      },
      8: {
        etapa: "💬 Etapa 3: Conversas na Cidade (Fases 8 a 10)",
        titulo: "Perguntas e Pedidos Educados",
        texto: "Para pedir algo com educação em inglês, usamos 'Can I have...' ou 'Where is...' para perguntar onde fica um lugar.",
        exemplo: "Exemplo: Where is the subway station? (Onde fica a estação de metrô?)"
      }
    },
    questoes: [
      // --- CENÁRIO 1: SALA DE AULA ---
      {
        tipo: "Completar frase",
        cenario: "sala",
        enunciado: "Complete a apresentação com a forma certa do verbo:",
        frase: "Hello! My name ___ Lucas and I am 13 years old.",
        dicaExtra: "Pense: 'My name' é uma coisa (it). Com 'he/she/it' usamos 'is'.",
        opcoes: ["am", "is", "are", "be"],
        correta: 1,
        explicacao: "'My name' equivale a 'it' (ele/isso), por isso usamos 'is'."
      },
      {
        tipo: "Tradução",
        cenario: "sala",
        enunciado: "Como se diz 'Bom dia, como você está?' em inglês?",
        frase: "Bom dia, como você está?",
        dicaExtra: "'Morning' lembra manhã, e 'how' significa como.",
        opcoes: [
          "Good night, who are you?",
          "Good morning, how are you?",
          "Good afternoon, where are you?",
          "Good evening, what is your name?"
        ],
        correta: 1,
        explicacao: "'Good morning' significa bom dia e 'how are you?' significa como você está."
      },
      {
        tipo: "Completar frase",
        cenario: "sala",
        enunciado: "Escolha o verbo correto para falar sobre seus amigos:",
        frase: "They ___ my best friends at school.",
        dicaExtra: "'They' está no plural (eles/elas), então pede o verbo do plural.",
        opcoes: ["am", "is", "are", "was"],
        correta: 2,
        explicacao: "Com o pronome 'They' (eles/elas), sempre usamos 'are'."
      },
      {
        tipo: "Vocabulário",
        cenario: "sala",
        enunciado: "O professor pediu para você abrir um objeto na aula. O que é?",
        frase: "Open your notebook, please.",
        dicaExtra: "Na escola, 'notebook' é onde você escreve suas anotações (caderno).",
        opcoes: [
          "Abra seu caderno, por favor.",
          "Feche sua mochila, por favor.",
          "Pegue sua borracha, por favor.",
          "Guarde seu lápis, por favor."
        ],
        correta: 0,
        explicacao: "'Notebook' em contexto escolar significa caderno (computador portátil é 'laptop')."
      },
      {
        tipo: "Completar frase",
        cenario: "sala",
        enunciado: "Complete a frase sobre o que você gosta de estudar:",
        frase: "I ___ English and Science every week.",
        dicaExtra: "Com 'I' (eu), o verbo fica na sua forma normal, sem 's' no final.",
        opcoes: ["study", "studies", "studying", "studied"],
        correta: 0,
        explicacao: "No presente simples, com 'I', usamos o verbo sem alterações: 'I study'."
      },
      {
        tipo: "Tradução",
        cenario: "sala",
        enunciado: "Como você diz 'Eu não entendi' para o professor?",
        frase: "Eu não entendi.",
        dicaExtra: "O verbo entender em inglês é 'understand'.",
        opcoes: [
          "I don't understand.",
          "I don't remember.",
          "I don't know.",
          "I don't agree."
        ],
        correta: 0,
        explicacao: "'I don't understand' significa 'Eu não entendo / não entendi'."
      },

      // --- CENÁRIO 2: PLACAS NA RUA ---
      {
        tipo: "Ler placa",
        cenario: "placas",
        enunciado: "Você vê esta placa na porta de uma loja. O que ela significa?",
        frase: "PULL TO OPEN",
        dicaExtra: "Atenção: 'Pull' não é empurrar! É o movimento de trazer a porta para você.",
        opcoes: [
          "Empurre para abrir",
          "Puxe para abrir",
          "Fechado para almoço",
          "Entrada proibida"
        ],
        correta: 1,
        explicacao: "'Pull' significa puxar (o contrário de 'Push', que significa empurrar)."
      },
      {
        tipo: "Vocabulário",
        cenario: "placas",
        enunciado: "Você precisa pegar um trem. Qual placa você deve seguir?",
        frase: "Placa da estação",
        dicaExtra: "Procure a palavra parecida com 'trem' em português.",
        opcoes: [
          "Way Out / Exit",
          "Train Platform",
          "No Parking",
          "Bus Stop"
        ],
        correta: 1,
        explicacao: "'Train Platform' indica a plataforma de embarque dos trens."
      },
      {
        tipo: "Completar frase",
        cenario: "placas",
        enunciado: "Complete o aviso sobre o horário do museu:",
        frase: "The museum ___ at 9 o'clock every day.",
        dicaExtra: "No presente simples, verbos no singular ganham a letra 's' no final.",
        opcoes: ["open", "opens", "opening", "opened"],
        correta: 1,
        explicacao: "No presente simples, verbos com 'it' (the museum) ganham um 's' no final: 'opens'."
      },
      {
        tipo: "Tradução",
        cenario: "placas",
        enunciado: "O que significa este aviso no transporte público?",
        frase: "Mind the gap",
        dicaExtra: "Aviso clássico do metrô sobre o espaço entre o vagão e o chão da estação.",
        opcoes: [
          "Cuidado com o vão entre o trem e a plataforma",
          "Proibido comer aqui",
          "Próxima parada: centro",
          "Apresente seu bilhete"
        ],
        correta: 0,
        explicacao: "'Gap' é espaço ou vão, e 'mind' aqui significa prestar atenção ou ter cuidado."
      },
      {
        tipo: "Ler placa",
        cenario: "placas",
        enunciado: "Você vê esta placa perto de um jardim. O que ela pede?",
        frase: "KEEP OFF THE GRASS",
        dicaExtra: "'Grass' significa grama.",
        opcoes: [
          "Não pise na grama",
          "Regue as plantas",
          "Entrada para animais",
          "Parque fechado"
        ],
        correta: 0,
        explicacao: "'Keep off' significa manter-se fora/longe, e 'grass' é grama."
      },
      {
        tipo: "Ler placa",
        cenario: "placas",
        enunciado: "No aeroporto, qual placa leva você ao local de pegar as malas?",
        frase: "Placa do aeroporto",
        dicaExtra: "A palavra para bagagem/mala é parecida com 'bagagem' em português.",
        opcoes: [
          "Baggage Claim",
          "Boarding Gate",
          "Passport Control",
          "Currency Exchange"
        ],
        correta: 0,
        explicacao: "'Baggage Claim' é a esteira de retirada de bagagens."
      },

      // --- CENÁRIO 3: CONVERSAS NA CIDADE ---
      {
        tipo: "Conversa",
        cenario: "conversa",
        enunciado: "Você está em uma padaria e quer pedir um suco de laranja:",
        frase: "___ I have an orange juice, please?",
        dicaExtra: "Começa com 'Can' para perguntar se você pode pegar/pedir algo.",
        opcoes: ["Can", "Am", "Does", "Are"],
        correta: 0,
        explicacao: "Usamos 'Can I have...' para fazer pedidos educados em lojas e restaurantes."
      },
      {
        tipo: "Tradução",
        cenario: "conversa",
        enunciado: "Um turista pergunta algo para você. O que ele quer saber?",
        frase: "Excuse me, where is the nearest library?",
        dicaExtra: "Cuidado com a pegadinha: 'library' é onde se empresta livros, não onde se compra!",
        opcoes: [
          "Com licença, onde fica a livraria mais próxima?",
          "Com licença, onde fica a biblioteca mais próxima?",
          "Desculpe, que horas abre a biblioteca?",
          "Com licença, onde fica a farmácia mais próxima?"
        ],
        correta: 1,
        explicacao: "'Library' é um falso cognato: significa biblioteca (livraria em inglês é 'bookstore')."
      },
      {
        tipo: "Conversa",
        cenario: "conversa",
        enunciado: "Complete a resposta educada ao agradecer alguém:",
        frase: "— Thank you very much! — You're ___!",
        dicaExtra: "Significa literalmente 'você é bem-vindo', usado como 'de nada'.",
        opcoes: ["welcome", "please", "sorry", "thanks"],
        correta: 0,
        explicacao: "'You're welcome' é a expressão padrão em inglês para dizer 'De nada'."
      },
      {
        tipo: "Conversa",
        cenario: "conversa",
        enunciado: "Você quer saber o preço de uma camiseta na loja. O que pergunta?",
        frase: "___ much is this T-shirt?",
        dicaExtra: "Para perguntar preço, usamos 'How much...'.",
        opcoes: ["How", "Who", "When", "Where"],
        correta: 0,
        explicacao: "'How much' significa 'quanto custa' ou 'quanto é'."
      },
      {
        tipo: "Tradução",
        cenario: "conversa",
        enunciado: "O atendente do restaurante pergunta para você:",
        frase: "Would you like the bill?",
        dicaExtra: "No restaurante, 'bill' (ou 'check') é o papel com o valor para pagar.",
        opcoes: [
          "Você gostaria do cardápio?",
          "Você gostaria da conta?",
          "Você gostaria de sobremesa?",
          "Você gostaria de água?"
        ],
        correta: 1,
        explicacao: "'The bill' significa a conta no restaurante."
      },
      {
        tipo: "Conversa",
        cenario: "conversa",
        enunciado: "Alguém pediu ajuda, mas você não sabe o caminho. Como responde?",
        frase: "Sorry, I ___ from here.",
        dicaExtra: "Para dizer 'eu não sou daqui', usamos 'I am not' (ou 'I'm not').",
        opcoes: ["am not", "is not", "are not", "do not"],
        correta: 0,
        explicacao: "Com 'I', a forma negativa é 'I am not' (não sou/não estou)."
      }
    ]
  },

  fr: {
    nome: "Francês",
    destino: "Paris",
    dicas: {
      1: {
        etapa: "📚 Etapa 1: Sala de Aula (Fases 1 a 3)",
        titulo: "Verbo 'Être' (Ser/Estar) e Cumprimentos",
        texto: "Em francês, 'Je suis' significa 'Eu sou/estou' e 'Tu es' significa 'Você é/está'. Para dizer bom dia, usamos 'Bonjour'.",
        exemplo: "Exemplo: Je suis étudiant. (Eu sou estudante.) / Bonjour, ça va ? (Bom dia, tudo bem?)"
      },
      4: {
        etapa: "🪧 Etapa 2: Placas na Rua (Fases 4 a 7)",
        titulo: "Artigos e Avisos Urbanos",
        texto: "Em francês, 'Le' (masculino) e 'La' (feminino) significam 'o' e 'a'. Antes de vogal, viram 'L’'.",
        exemplo: "Exemplo: La gare (A estação de trem) / L'entrée (A entrada) / Sortie (Saída)."
      },
      8: {
        etapa: "💬 Etapa 3: Conversas na Cidade (Fases 8 a 10)",
        titulo: "Pedindo Informações e Alimentos",
        texto: "Para pedir algo com educação em um café, usamos 'Je voudrais...' (Eu gostaria de...) e sempre dizemos 'S'il vous plaît' (Por favor).",
        exemplo: "Exemplo: Je voudrais un croissant, s'il vous plaît."
      }
    },
    questoes: [
      // --- CENÁRIO 1: SALA DE AULA ---
      {
        tipo: "Completar frase",
        cenario: "sala",
        enunciado: "Complete a frase dizendo quem você é:",
        frase: "Bonjour ! Je ___ élève au collège.",
        dicaExtra: "Com 'Je' (eu), o verbo ser/estar é 'suis'.",
        opcoes: ["suis", "es", "sont", "est"],
        correta: 0,
        explicacao: "Com 'Je' (eu), a forma correta do verbo être é 'suis' (Je suis = Eu sou)."
      },
      {
        tipo: "Tradução",
        cenario: "sala",
        enunciado: "Como se diz 'Obrigado(a)' em francês?",
        frase: "Obrigado(a)",
        dicaExtra: "É uma palavra bem curta de 5 letras que começa com 'M'.",
        opcoes: [
          "Pardon",
          "Merci",
          "Au revoir",
          "Bonjour"
        ],
        correta: 1,
        explicacao: "'Merci' significa obrigado(a). 'Pardon' é desculpa/licença e 'Au revoir' é tchau."
      },
      {
        tipo: "Completar frase",
        cenario: "sala",
        enunciado: "Escolha a palavra certa para perguntar 'Como você está?':",
        frase: "Salut ! Comment ___ -tu ?",
        dicaExtra: "Vem do verbo ir ('aller') conjugado para 'tu': 'vas'.",
        opcoes: ["vas", "suis", "est", "sont"],
        correta: 0,
        explicacao: "Na expressão 'Comment vas-tu ?', usamos 'vas' (do verbo aller, ir) para perguntar como a pessoa vai."
      },
      {
        tipo: "Vocabulário",
        cenario: "sala",
        enunciado: "O professor diz para você pegar um objeto na mochila. Qual é?",
        frase: "Prends ton stylo.",
        dicaExtra: "'Stylo' é o objeto usado para escrever à tinta.",
        opcoes: [
          "Pegue sua caneta.",
          "Pegue sua régua.",
          "Pegue seu livro.",
          "Pegue seu caderno."
        ],
        correta: 0,
        explicacao: "'Stylo' significa caneta em francês."
      },
      {
        tipo: "Completar frase",
        cenario: "sala",
        enunciado: "Complete a frase dizendo o idioma que você fala:",
        frase: "Je ___ un peu français. (Eu falo um pouco de francês.)",
        dicaExtra: "Com 'Je', o verbo 'parler' (falar) termina com a letra 'e'.",
        opcoes: ["parle", "parles", "parlons", "parlez"],
        correta: 0,
        explicacao: "Para 'Je' (eu), conjugamos 'Je parle' (eu falo)."
      },
      {
        tipo: "Tradução",
        cenario: "sala",
        enunciado: "Como você diz 'Até amanhã!' ao sair da escola?",
        frase: "Até amanhã!",
        dicaExtra: "A palavra para amanhã em francês é 'demain'.",
        opcoes: [
          "À demain !",
          "À bientôt !",
          "Bonsoir !",
          "Bonne nuit !"
        ],
        correta: 0,
        explicacao: "'À demain' significa 'Até amanhã' ('Bonsoir' é boa noite)."
      },

      // --- CENÁRIO 2: PLACAS NA RUA ---
      {
        tipo: "Ler placa",
        cenario: "placas",
        enunciado: "Você está no metrô de Paris e vê esta placa. Para onde ela aponta?",
        frase: "SORTIE",
        dicaExtra: "Lembra o verbo 'sair' (sortir).",
        opcoes: [
          "Entrada",
          "Saída",
          "Bilheteria",
          "Escada"
        ],
        correta: 1,
        explicacao: "'Sortie' vem do verbo 'sortir' (sair) e indica a saída."
      },
      {
        tipo: "Vocabulário",
        cenario: "placas",
        enunciado: "Qual placa indica o local onde compramos pães e doces na França?",
        frase: "Loja da esquina",
        dicaExtra: "'Bibliothèque' é biblioteca e 'Pharmacie' é farmácia.",
        opcoes: [
          "Boulangerie",
          "Bibliothèque",
          "Pharmacie",
          "Boucherie"
        ],
        correta: 0,
        explicacao: "'Boulangerie' é padaria em francês."
      },
      {
        tipo: "Completar frase",
        cenario: "placas",
        enunciado: "Complete com o artigo correto antes de vogal:",
        frase: "___ école est ouverte aujourd'hui. (A escola está aberta hoje.)",
        dicaExtra: "Como 'école' começa com a vogal 'é', usamos o artigo com apóstrofo.",
        opcoes: ["Le", "La", "L'", "Les"],
        correta: 2,
        explicacao: "Como 'école' começa com vogal, usamos 'L'' em vez de 'La'."
      },
      {
        tipo: "Tradução",
        cenario: "placas",
        enunciado: "O que significa este aviso na porta?",
        frase: "OUVERT",
        dicaExtra: "Significa o contrário de fechado ('fermé').",
        opcoes: [
          "Fechado",
          "Aberto",
          "Empurre",
          "Puxe"
        ],
        correta: 1,
        explicacao: "'Ouvert' significa aberto (o contrário é 'Fermé', fechado)."
      },
      {
        tipo: "Ler placa",
        cenario: "placas",
        enunciado: "Você vê uma placa escrita 'INTERDIT DE STATIONNER'. O que significa?",
        frase: "INTERDIT DE STATIONNER",
        dicaExtra: "'Interdit' lembra interditado/proibido.",
        opcoes: [
          "Proibido estacionar",
          "Estacionamento gratuito",
          "Área escolar",
          "Velocidade máxima"
        ],
        correta: 0,
        explicacao: "'Interdit de stationner' significa proibido estacionar."
      },
      {
        tipo: "Ler placa",
        cenario: "placas",
        enunciado: "Na rua, uma placa aponta para 'CENTRE-VILLE'. Para onde você vai?",
        frase: "CENTRE-VILLE",
        dicaExtra: "'Ville' significa cidade.",
        opcoes: [
          "Para o centro da cidade",
          "Para o aeroporto",
          "Para a praia",
          "Para o hospital"
        ],
        correta: 0,
        explicacao: "'Centre-ville' significa centro da cidade."
      },

      // --- CENÁRIO 3: CONVERSAS NA CIDADE ---
      {
        tipo: "Conversa",
        cenario: "conversa",
        enunciado: "Você quer pedir uma água em um café. Qual é a forma mais educada?",
        frase: "___ une bouteille d'eau, s'il vous plaît.",
        dicaExtra: "Começa com 'Je' (eu) + 'voudrais' (gostaria).",
        opcoes: ["Je voudrais", "Tu as", "Il est", "Nous sommes"],
        correta: 0,
        explicacao: "'Je voudrais' significa 'Eu gostaria' e é a forma mais educada de fazer um pedido."
      },
      {
        tipo: "Tradução",
        cenario: "conversa",
        enunciado: "O que a pessoa está perguntando na rua?",
        frase: "Où est la gare, s'il vous plaît ?",
        dicaExtra: "'Où' significa 'onde' e 'la gare' é a estação ferroviária.",
        opcoes: [
          "Onde fica a estação de trem, por favor?",
          "Que horas passa o ônibus, por favor?",
          "Quanto custa o bilhete, por favor?",
          "Onde fica o hotel, por favor?"
        ],
        correta: 0,
        explicacao: "'Où est' significa 'Onde fica' e 'la gare' é a estação de trem."
      },
      {
        tipo: "Conversa",
        cenario: "conversa",
        enunciado: "Complete a despedida ao sair da loja:",
        frase: "Merci beaucoup, bonne ___ ! (Muito obrigado, tenha um bom dia!)",
        dicaExtra: "'Nuit' é noite e 'pomme' é maçã.",
        opcoes: ["journée", "nuit", "pomme", "table"],
        correta: 0,
        explicacao: "'Bonne journée' é usado para desejar um bom dia ao se despedir."
      },
      {
        tipo: "Conversa",
        cenario: "conversa",
        enunciado: "Você quer perguntar quanto custa um suco. Como se diz?",
        frase: "C'est ___ ?",
        dicaExtra: "A palavra para 'quanto' em francês é 'combien'.",
        opcoes: ["combien", "pourquoi", "quand", "comment"],
        correta: 0,
        explicacao: "'C'est combien ?' é a forma mais comum de perguntar 'Quanto custa?'."
      },
      {
        tipo: "Tradução",
        cenario: "conversa",
        enunciado: "Alguém esbarra em você na calçada e diz:",
        frase: "Excusez-moi !",
        dicaExtra: "É muito parecido com 'Excuse me' em inglês.",
        opcoes: [
          "Com licença / Desculpe-me!",
          "Muito prazer!",
          "Parabéns!",
          "Até logo!"
        ],
        correta: 0,
        explicacao: "'Excusez-moi' significa 'Com licença' ou 'Desculpe-me'."
      },
      {
        tipo: "Conversa",
        cenario: "conversa",
        enunciado: "Complete a resposta quando alguém agradece você:",
        frase: "— Merci ! — De ___ !",
        dicaExtra: "Para dizer 'De nada' em francês, usamos 'De rien'.",
        opcoes: ["rien", "oui", "non", "bien"],
        correta: 0,
        explicacao: "'De rien' significa literalmente 'De nada'."
      }
    ]
  }
};

// Variáveis de estado do jogo
let dificuldadeAtual = "medio";
let idiomaAtual = "en";
let questoesPartidaAtual = [];
let ultimosEnunciadosPorIdioma = { en: [], fr: [] };
let indiceQuestao = 0;
let acertos = 0;
let vidasRestantes = MAX_VIDAS;
let filaErros = [];
let emModoRevisao = false;
let tempoInicio = 0;
let respondeuAtual = false;

// Referências aos elementos da tela
const palcoCenario = document.getElementById("palco-cenario");
const iconeCenario = document.getElementById("icone-cenario");
const legendaCenario = document.getElementById("legenda-cenario");
const badgeVidas = document.getElementById("badge-vidas");
const barraStatus = document.getElementById("barra-status");
const textoFase = document.getElementById("texto-fase");
const barraProgresso = document.getElementById("barra-progresso");
const textoPontos = document.getElementById("texto-pontos");

const telaCapa = document.getElementById("tela-capa");
const telaInicio = document.getElementById("tela-inicio");
const telaDica = document.getElementById("tela-dica");
const telaJogo = document.getElementById("tela-jogo");
const telaFim = document.getElementById("tela-fim");
const textoMetaInicio = document.getElementById("texto-meta-inicio");

const etiquetaEtapa = document.getElementById("etiqueta-etapa");
const tituloDica = document.getElementById("titulo-dica");
const textoDica = document.getElementById("texto-dica");
const exemploDica = document.getElementById("exemplo-dica");

const tagTipo = document.getElementById("tag-tipo");
const tagNivel = document.getElementById("tag-nivel");
const tagRevisao = document.getElementById("tag-revisao");
const textoEnunciado = document.getElementById("texto-enunciado");
const fraseDestaque = document.getElementById("frase-destaque");
const dicaApoioFacil = document.getElementById("dica-apoio-facil");
const listaOpcoes = document.getElementById("lista-opcoes");

const caixaFeedback = document.getElementById("caixa-feedback");
const tituloFeedback = document.getElementById("titulo-feedback");
const textoFeedback = document.getElementById("texto-feedback");
const btnProximo = document.getElementById("btn-proximo");

// ============================================================
// FUNÇÕES DE SORTEIO E EMBARALHAMENTO
// ============================================================
function embaralharLista(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function prepararQuestaoComOpcoesEmbaralhadas(questaoOriginal) {
  const textoCorreto = questaoOriginal.opcoes[questaoOriginal.correta];
  const opcoesEmbaralhadas = embaralharLista(questaoOriginal.opcoes);
  return {
    ...questaoOriginal,
    opcoes: opcoesEmbaralhadas,
    correta: opcoesEmbaralhadas.indexOf(textoCorreto)
  };
}

function sortearQuestoesDaPartida(idioma) {
  const todasQuestoes = CONTEUDO_IDIOMAS[idioma].questoes;
  const anteriores = ultimosEnunciadosPorIdioma[idioma] || [];

  const planosCenario = [
    { cenario: "sala", quantidade: 3 },
    { cenario: "placas", quantidade: 4 },
    { cenario: "conversa", quantidade: 3 }
  ];

  const selecionadas = [];

  planosCenario.forEach(({ cenario, quantidade }) => {
    const doCenario = todasQuestoes.filter((q) => q.cenario === cenario);
    const inedita = embaralharLista(doCenario.filter((q) => !anteriores.includes(q.frase)));
    const repetida = embaralharLista(doCenario.filter((q) => anteriores.includes(q.frase)));
    const poolOrdenado = [...inedita, ...repetida];

    const escolhidas = poolOrdenado
      .slice(0, quantidade)
      .map(prepararQuestaoComOpcoesEmbaralhadas);

    selecionadas.push(...escolhidas);
  });

  ultimosEnunciadosPorIdioma[idioma] = selecionadas.map((q) => q.frase);
  return selecionadas;
}

// ============================================================
// INTEGRAÇÃO COM O PORTAL (Mensagens postMessage)
// ============================================================
function notificarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme") {
    const escuro = dados.theme === "dark" || dados.dark === true;
    document.body.classList.toggle("tema-escuro", escuro);
    notificarAlturaPortal();
  }

  if (dados.type === "vrgame:fullscreen") {
    if (dados.fullscreen && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (!dados.fullscreen && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    notificarAlturaPortal();
  }
});

window.addEventListener("resize", notificarAlturaPortal);

// ============================================================
// CONTROLE DE TELAS, VIDAS E CENÁRIOS ANIMADOS
// ============================================================
function mostrarTela(telaAtiva) {
  [telaCapa, telaInicio, telaDica, telaJogo, telaFim].forEach((tela) => {
    tela.hidden = tela !== telaAtiva;
  });
  notificarAlturaPortal();
}

function atualizarVidas(perdeuVidaAgora = false) {
  const coracoesCheios = "❤️".repeat(Math.max(0, vidasRestantes));
  const coracoesVazios = "🖤".repeat(Math.max(0, MAX_VIDAS - vidasRestantes));
  badgeVidas.textContent = coracoesCheios + coracoesVazios;
  badgeVidas.setAttribute("aria-label", `${vidasRestantes} de ${MAX_VIDAS} vidas restantes`);

  if (perdeuVidaAgora) {
    badgeVidas.classList.remove("animar-perda-vida");
    void badgeVidas.offsetWidth;
    badgeVidas.classList.add("animar-perda-vida");
  }
}

function atualizarCenario(tipoCenario, textoCustomizado) {
  palcoCenario.className = "palco-cenario";
  iconeCenario.className = "elemento-central";
  void iconeCenario.offsetWidth;

  if (tipoCenario === "aeroporto") {
    palcoCenario.classList.add("cenario-aeroporto");
    iconeCenario.textContent = "🛫";
    legendaCenario.textContent = textoCustomizado || "Bem-vindo ao embarque internacional!";
  } else if (tipoCenario === "voo") {
    palcoCenario.classList.add("cenario-voo");
    iconeCenario.textContent = "✈️";
    iconeCenario.classList.add("animar-aviao");
    legendaCenario.textContent = textoCustomizado || "Decolando rumo ao novo idioma...";
  } else if (tipoCenario === "sala") {
    palcoCenario.classList.add("cenario-sala");
    iconeCenario.textContent = "🏫";
    iconeCenario.classList.add("animar-cenario");
    legendaCenario.textContent = textoCustomizado || "Cenário 1: Sala de Aula";
  } else if (tipoCenario === "placas") {
    palcoCenario.classList.add("cenario-placas");
    iconeCenario.textContent = "🪧";
    iconeCenario.classList.add("animar-cenario");
    legendaCenario.textContent = textoCustomizado || "Cenário 2: Lendo Placas na Rua";
  } else if (tipoCenario === "conversa") {
    palcoCenario.classList.add("cenario-conversa");
    iconeCenario.textContent = "🗣️";
    iconeCenario.classList.add("animar-cenario");
    legendaCenario.textContent = textoCustomizado || "Cenário 3: Conversando na Cidade";
  } else if (tipoCenario === "gameover") {
    palcoCenario.classList.add("cenario-gameover");
    iconeCenario.textContent = "💔";
    iconeCenario.classList.add("animar-cenario");
    legendaCenario.textContent = textoCustomizado || "Suas 5 vidas acabaram! Voo cancelado.";
  }
}

function atualizarBarraStatus() {
  const totalFases = questoesPartidaAtual.length;
  if (emModoRevisao) {
    textoFase.textContent = `Revisão (${filaErros.length} restante${filaErros.length > 1 ? "s" : ""})`;
    barraProgresso.style.width = "100%";
  } else {
    const numeroAtual = Math.min(indiceQuestao + 1, totalFases);
    textoFase.textContent = `Fase ${numeroAtual}/${totalFases}`;
    const porcentagem = (indiceQuestao / totalFases) * 100;
    barraProgresso.style.width = `${porcentagem}%`;
  }
  textoPontos.textContent = `Acertos: ${acertos}`;
}

// ============================================================
// FLUXO DO JOGO
// ============================================================
function selecionarDificuldade(novaDificuldade) {
  dificuldadeAtual = novaDificuldade;
  document.querySelectorAll(".btn-dificuldade").forEach((botao) => {
    botao.classList.toggle("selecionada", botao.dataset.dificuldade === novaDificuldade);
  });
  textoMetaInicio.innerHTML = CONFIG_DIFICULDADES[novaDificuldade].descricaoInicio;
  notificarAlturaPortal();
}

function iniciarViagem(idioma) {
  idiomaAtual = idioma;
  questoesPartidaAtual = sortearQuestoesDaPartida(idiomaAtual);
  indiceQuestao = 0;
  acertos = 0;
  vidasRestantes = MAX_VIDAS;
  filaErros = [];
  emModoRevisao = false;
  tempoInicio = Date.now();

  const dadosIdioma = CONTEUDO_IDIOMAS[idiomaAtual];
  const configDif = CONFIG_DIFICULDADES[dificuldadeAtual];

  badgeVidas.hidden = false;
  atualizarVidas(false);

  barraStatus.hidden = false;
  atualizarBarraStatus();

  atualizarCenario("voo", `Voando para ${dadosIdioma.destino} (${dadosIdioma.nome})...`);

  if (configDif.mostrarCartoesDica) {
    exibirDicaEtapa(1);
  } else {
    carregarQuestaoAtual();
  }
}

function exibirDicaEtapa(numeroFase) {
  const dica = CONTEUDO_IDIOMAS[idiomaAtual].dicas[numeroFase];
  etiquetaEtapa.textContent = dica.etapa;
  tituloDica.textContent = dica.titulo;
  textoDica.textContent = dica.texto;
  exemploDica.textContent = dica.exemplo;
  mostrarTela(telaDica);
}

function carregarQuestaoAtual() {
  respondeuAtual = false;
  caixaFeedback.hidden = true;
  caixaFeedback.className = "caixa-feedback";
  listaOpcoes.innerHTML = "";

  const configDif = CONFIG_DIFICULDADES[dificuldadeAtual];
  const indiceReal = emModoRevisao ? filaErros[0] : indiceQuestao;
  const questao = questoesPartidaAtual[indiceReal];

  atualizarBarraStatus();
  atualizarCenario(questao.cenario);

  tagTipo.textContent = questao.tipo;
  tagNivel.textContent = configDif.rotulo;
  tagRevisao.hidden = !emModoRevisao;
  textoEnunciado.textContent = questao.enunciado;
  fraseDestaque.textContent = questao.frase;

  if (configDif.mostrarDicaNaQuestao && questao.dicaExtra) {
    dicaApoioFacil.textContent = `💡 Dica: ${questao.dicaExtra}`;
    dicaApoioFacil.hidden = false;
  } else {
    dicaApoioFacil.hidden = true;
  }

  questao.opcoes.forEach((textoOpcao, index) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn-opcao";
    botao.textContent = textoOpcao;
    botao.addEventListener("click", () => verificarResposta(index, botao));
    listaOpcoes.appendChild(botao);
  });

  mostrarTela(telaJogo);
}

function verificarResposta(indiceEscolhido, botaoClicado) {
  if (respondeuAtual) return;
  respondeuAtual = true;

  const indiceReal = emModoRevisao ? filaErros[0] : indiceQuestao;
  const questao = questoesPartidaAtual[indiceReal];
  const todosBotoes = listaOpcoes.querySelectorAll(".btn-opcao");

  todosBotoes.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === questao.correta) {
      btn.classList.add("correta");
    }
  });

  const acertou = indiceEscolhido === questao.correta;

  if (acertou) {
    acertos += 1;
    caixaFeedback.classList.add("acerto");
    tituloFeedback.textContent = "✅ Muito bem! Resposta correta!";
    btnProximo.textContent = "Continuar ➡️";
    if (emModoRevisao) {
      filaErros.shift();
    }
  } else {
    vidasRestantes -= 1;
    atualizarVidas(true);

    botaoClicado.classList.add("incorreta");
    caixaFeedback.classList.add("erro");

    if (vidasRestantes <= 0) {
      tituloFeedback.textContent = "💔 5º erro! Suas 5 vidas acabaram!";
      btnProximo.textContent = "Ver Resultado Final";
    } else {
      tituloFeedback.textContent = `❌ Você perdeu 1 vida! (${vidasRestantes} restante${vidasRestantes > 1 ? "s" : ""})`;
      btnProximo.textContent = "Continuar ➡️";
    }

    if (!emModoRevisao) {
      filaErros.push(indiceReal);
    } else {
      const erroAtual = filaErros.shift();
      filaErros.push(erroAtual);
    }
  }

  textoFeedback.textContent = questao.explicacao;
  caixaFeedback.hidden = false;
  atualizarBarraStatus();
  notificarAlturaPortal();
}

function avancarEtapa() {
  if (vidasRestantes <= 0) {
    finalizarJogo(true);
    return;
  }

  const configDif = CONFIG_DIFICULDADES[dificuldadeAtual];

  if (!emModoRevisao) {
    indiceQuestao += 1;

    if (configDif.mostrarCartoesDica && indiceQuestao === 3) {
      atualizarCenario("placas", "Chegando às ruas da cidade!");
      exibirDicaEtapa(4);
      return;
    }
    if (configDif.mostrarCartoesDica && indiceQuestao === 7) {
      atualizarCenario("conversa", "Hora de conversar com os moradores!");
      exibirDicaEtapa(8);
      return;
    }

    if (indiceQuestao < questoesPartidaAtual.length) {
      carregarQuestaoAtual();
      return;
    }

    if (filaErros.length > 0) {
      emModoRevisao = true;
      atualizarCenario("voo", "🔄 Hora de revisar e refazer os desafios que você errou!");
      carregarQuestaoAtual();
      return;
    }

    finalizarJogo(false);
  } else {
    if (filaErros.length > 0) {
      carregarQuestaoAtual();
    } else {
      finalizarJogo(false);
    }
  }
}

function finalizarJogo(perdeuPorVidas = false) {
  const configDif = CONFIG_DIFICULDADES[dificuldadeAtual];
  const totalFases = questoesPartidaAtual.length;
  const metaMinima = configDif.metaMinima;
  const venceu = !perdeuPorVidas && acertos >= metaMinima;
  const tempoTotalMs = Date.now() - tempoInicio;
  const errosCometidos = MAX_VIDAS - vidasRestantes;

  barraProgresso.style.width = "100%";
  textoFase.textContent = perdeuPorVidas ? "Fim de Jogo" : "Concluído!";

  const cartaoResultado = document.getElementById("cartao-resultado");
  const iconeResultado = document.getElementById("icone-resultado");
  const tituloResultado = document.getElementById("titulo-resultado");
  const resumoPontos = document.getElementById("resumo-pontos");
  const mensagemFinal = document.getElementById("mensagem-final");

  cartaoResultado.classList.remove("derrota");

  if (perdeuPorVidas) {
    cartaoResultado.classList.add("derrota");
    iconeResultado.textContent = "💔";
    tituloResultado.textContent = "Voo Cancelado! Você perdeu suas 5 vidas";
    atualizarCenario("gameover", "Você errou 5 vezes e ficou sem vidas.");
    mensagemFinal.textContent = "Não desanime! Leia as explicações com atenção e clique em Jogar Novamente para tentar de novo.";
  } else if (venceu) {
    iconeResultado.textContent = "🏆";
    tituloResultado.textContent = "Parabéns! Você venceu a viagem!";
    atualizarCenario("voo", `Missão cumprida em ${CONTEUDO_IDIOMAS[idiomaAtual].nome} (${configDif.rotulo})!`);
    mensagemFinal.textContent = "Você dominou a gramática básica, entendeu placas e mandou bem nas conversas do dia a dia!";
  } else {
    iconeResultado.textContent = "🧭";
    tituloResultado.textContent = "Quase lá! Tente mais uma vez";
    atualizarCenario("aeroporto", "Continue praticando para bater a meta!");
    mensagemFinal.textContent = `No nível ${configDif.rotulo}, você precisa de pelo menos ${metaMinima} acertos para vencer. Que tal jogar de novo e superar esse desafio?`;
  }

  resumoPontos.textContent = `Sua pontuação: ${acertos} de ${totalFases} acertos • Vidas restantes: ${vidasRestantes}/${MAX_VIDAS}`;
  mostrarTela(telaFim);

  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: acertos,
      maxScore: totalFases,
      timeMs: tempoTotalMs,
      detail: {
        jogo: "estacao-poliglota",
        idioma: idiomaAtual,
        dificuldade: dificuldadeAtual,
        erros: errosCometidos
      }
    },
    "*"
  );
}

// ============================================================
// EVENTOS DOS BOTÕES
// ============================================================
document.getElementById("btn-abrir-jogo").addEventListener("click", () => {
  atualizarCenario("aeroporto", "Escolha a dificuldade e seu destino para decolar!");
  mostrarTela(telaInicio);
});

document.querySelectorAll(".btn-dificuldade").forEach((botao) => {
  botao.addEventListener("click", () => {
    selecionarDificuldade(botao.dataset.dificuldade);
  });
});

document.querySelectorAll(".btn-idioma").forEach((botao) => {
  botao.addEventListener("click", () => {
    iniciarViagem(botao.dataset.idioma);
  });
});

document.getElementById("btn-comecar-etapa").addEventListener("click", () => {
  carregarQuestaoAtual();
});

btnProximo.addEventListener("click", avancarEtapa);

document.getElementById("btn-jogar-novamente").addEventListener("click", () => {
  iniciarViagem(idiomaAtual);
});

document.getElementById("btn-trocar-idioma").addEventListener("click", () => {
  barraStatus.hidden = true;
  badgeVidas.hidden = true;
  atualizarCenario("aeroporto", "Escolha a dificuldade e seu destino para decolar!");
  mostrarTela(telaInicio);
});

document.getElementById("btn-tema").addEventListener("click", () => {
  document.body.classList.toggle("tema-escuro");
  notificarAlturaPortal();
});

// Inicialização ao carregar a página (abre na capa)
window.addEventListener("DOMContentLoaded", () => {
  atualizarCenario("aeroporto", "Bem-vindo ao embarque internacional!");
  mostrarTela(telaCapa);
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  notificarAlturaPortal();
});