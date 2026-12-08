// Banco de pergunta: cada objeto possui pista, opções e a resposta.
const questions = [
  {
    clues: [
      ["COR", "Amarelo, com detalhes vermelhos nas bochechas."],
      ["TIPO", "Elétrico."],
      ["GERAÇÃO", "1ª geração — região de Kanto."]
    ],
    options: ["Pikachu", "Jolteon", "Pichu", "Raichu", "Magnemite"],
    answer: "Pikachu",
    image: "assets/images/pikachu.avif",
    fact: "É conhecido por armazenar eletricidade em suas bochechas."
  },
  {
    clues: [
      ["COR", "Verde, com uma semente nas costas."],
      ["TIPO", "Grama e Veneno."],
      ["GERAÇÃO", "1ª geração — região de Kanto."]
    ],
    options: ["Chikorita", "Bulbasaur", "Treecko", "Oddish", "Bellsprout"],
    answer: "Bulbasaur",
    image: "assets/images/bulbasaur.avif",
    fact: "A semente em suas costas cresce e armazena energia."
  },
  {
    clues: [
      ["COR", "Laranja, com uma chama na ponta da cauda."],
      ["TIPO", "Fogo."],
      ["GERAÇÃO", "1ª geração — região de Kanto."]
    ],
    options: ["Growlithe", "Torchic", "Charmander", "Vulpix", "Cyndaquil"],
    answer: "Charmander",
    image: "assets/images/charmander.avif",
    fact: "A chama de sua cauda indica sua condição física e emocional."
  },
  {
    clues: [
      ["COR", "Azul, com uma carapaça resistente."],
      ["TIPO", "Água."],
      ["GERAÇÃO", "1ª geração — região de Kanto."]
    ],
    options: ["Piplup", "Totodile", "Mudkip", "Squirtle", "Lapras"],
    answer: "Squirtle",
    image: "assets/images/squirtle.avif",
    fact: "Dispara jatos de água e se protege dentro da carapaça."
  },
  {
    clues: [
      ["COR", "Rosa, com orelhas pontudas e uma cauda enrolada."],
      ["TIPO", "Fada."],
      ["GERAÇÃO", "6ª geração — região de Kalos."]
    ],
    options: ["Clefairy", "Audino", "Jigglypuff", "Sylveon", "Spritzee"],
    answer: "Sylveon",
    image: "assets/images/sylveon.avif",
    fact: "Suas fitas sensoriais ajudam a acalmar quem está por perto."
  },
  {
    clues: [
      ["COR", "Azul-claro, com aparência de dragão pequeno."],
      ["TIPO", "Dragão."],
      ["GERAÇÃO", "1ª geração — região de Kanto."]
    ],
    options: ["Dratini", "Gible", "Axew", "Bagon", "Horsea"],
    answer: "Dratini",
    image: "assets/images/dratini.avif",
    fact: "É um Pokémon serpentino que vive em ambientes aquáticos."
  },
  {
    clues: [
      ["COR", "Roxo, com aparência de fantasma e sorriso travesso."],
      ["TIPO", "Fantasma e Veneno."],
      ["GERAÇÃO", "1ª geração — região de Kanto."]
    ],
    options: ["Misdreavus", "Gastly", "Haunter", "Gengar", "Shuppet"],
    answer: "Gengar",
    image: "assets/images/gengar.avif",
    fact: "Adora se esconder nas sombras e assustar pessoas desavisadas."
  },
  {
    clues: [
      ["COR", "Branco e azul, com aparência de raposa."],
      ["TIPO", "Gelo."],
      ["GERAÇÃO", "1ª geração — região de Kanto (forma de Alola)."]
    ],
    options: ["Glaceon", "Vulpix de Alola", "Snorunt", "Sneasel", "Froslass"],
    answer: "Vulpix de Alola",
    image: "assets/images/vulpix-alolan.avif",
    fact: "Sua forma de Alola se adaptou ao clima gelado das montanhas."
  },
  {
    clues: [
      ["COR", "Metálico, com corpo prateado e formato de noz."],
      ["TIPO", "Aço e Psíquico."],
      ["GERAÇÃO", "3ª geração — região de Hoenn."]
    ],
    options: ["Bronzor", "Metang", "Klink", "Mawile", "Beldum"],
    answer: "Beldum",
    image: "assets/images/beldum.avif",
    fact: "Usa ondas magnéticas para se comunicar com outros Beldum."
  },
  {
    clues: [
      ["COR", "Azul-escuro, com aparência de morcego e asas grandes."],
      ["TIPO", "Dragão e Voador."],
      ["GERAÇÃO", "3ª geração — região de Hoenn."]
    ],
    options: ["Noivern", "Salamence", "Dragonite", "Altaria", "Crobat"],
    answer: "Salamence",
    image: "assets/images/salamence.avif",
    fact: "Conseguiu desenvolver asas após sonhar por muito tempo em voar."
  }
];

// Elementos da página.
const startScreen = document.querySelector("#start-screen");
const quizScreen = document.querySelector("#quiz-screen");
const resultScreen = document.querySelector("#result-screen");
const startButton = document.querySelector("#start-button");
const restartButton = document.querySelector("#restart-button");
const nextButton = document.querySelector("#next-button");
const clueList = document.querySelector("#clue-list");
const optionsContainer = document.querySelector("#options");
const feedback = document.querySelector("#feedback");
const reveal = document.querySelector("#reveal");
const pokemonImage = document.querySelector("#pokemon-image");
const pokemonName = document.querySelector("#pokemon-name");
const pokemonFact = document.querySelector("#pokemon-fact");
const scoreElement = document.querySelector("#score");
const questionCounter = document.querySelector("#question-counter");
const progressPercent = document.querySelector("#progress-percent");
const progressFill = document.querySelector("#progress-fill");
const progressBar = document.querySelector("#progress-bar");
const backgroundAudio = document.querySelector("#background-audio");
const questionAudio = document.querySelector("#question-audio");

// Contador de pontos.
let currentQuestion = 0;
let score = 0;
let answerLocked = false;

// Inicia a partida e reproduzie a música depois da interação do usuário.
function startGame() {
  currentQuestion = 0;
  score = 0;
  scoreElement.textContent = String(score);
  showScreen(quizScreen);
  backgroundAudio.volume = 0.25;
  backgroundAudio.play().catch(() => {
  });
  showQuestion();
}

function showScreen(screenToShow) {
  [startScreen, quizScreen, resultScreen].forEach((screen) => {
    screen.hidden = screen !== screenToShow;
  });
}

// Aqui está a função do quiz. Suas alternativas e escolhas de pokemon.
function showQuestion() {
  answerLocked = false;
  const question = questions[currentQuestion];

  questionCounter.textContent = `PERGUNTA ${currentQuestion + 1} DE ${questions.length}`;
  const percent = Math.round(((currentQuestion + 1) / questions.length) * 100);
  progressPercent.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  progressBar.setAttribute("aria-valuenow", String(currentQuestion + 1));

  clueList.replaceChildren();
  question.clues.forEach(([label, description]) => {
    const item = document.createElement("li");
    const title = document.createElement("strong");
    const text = document.createElement("span");
    title.textContent = label;
    text.textContent = description;
    item.append(title, text);
    clueList.append(item);
  });

  optionsContainer.replaceChildren();
  question.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-button";
    button.textContent = option;
    button.addEventListener("click", () => chooseAnswer(option, button));
    optionsContainer.append(button);
  });

  feedback.hidden = true;
  feedback.textContent = "";
  feedback.className = "feedback";
  reveal.hidden = true;
  nextButton.hidden = true;

  // Toda vez que uma pergunta aparece o audio se repete.
  questionAudio.currentTime = 0;
  questionAudio.play().catch(() => {
  });
}

// Vê se a resposta tá certa e impede de escolher outra.
function chooseAnswer(selectedOption, selectedButton) {
  if (answerLocked) return;
  answerLocked = true;

  const question = questions[currentQuestion];
  const isCorrect = selectedOption === question.answer;

  if (isCorrect) {
    score += 1;
    scoreElement.textContent = String(score);
    feedback.textContent = "Muito bem! Resposta correta!";
    feedback.classList.add("good");
  } else {
    feedback.textContent = `Não foi dessa vez! A resposta correta é ${question.answer}.`;
    feedback.classList.add("bad");
  }
  feedback.hidden = false;

  // desativa o botão e mudar a cor para certo ou errado.
  optionsContainer.querySelectorAll("button").forEach((button) => {
    button.disabled = true;
    if (button.textContent === question.answer) {
      button.classList.add("correct");
    } else if (button === selectedButton && !isCorrect) {
      button.classList.add("wrong");
    }
  });

  // Mostra a imagem e uma curiosidade do Pokémon.
  pokemonImage.src = question.image;
  pokemonImage.alt = `Imagem de ${question.answer}`;
  pokemonName.textContent = question.answer;
  pokemonFact.textContent = question.fact;
  reveal.hidden = false;

  nextButton.textContent = currentQuestion === questions.length - 1
    ? "VER RESULTADO →"
    : "PRÓXIMA PERGUNTA →";
  nextButton.hidden = false;
}

function goToNextQuestion() {
  if (!answerLocked) return;
  currentQuestion += 1;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// Diz o titulo da pessoa com base no numero de acertos.
function showResult() {
  showScreen(resultScreen);
  document.querySelector("#final-score").textContent = String(score);

  let title;
  let message;

  if (score <= 2) {
    title = "Treinador Aspirante";
    message = "Sua jornada Pokémon está só começando! Continue explorando as regiões, conhecendo espécies e aprendendo sobre seus tipos. Todo Mestre Pokémon já foi um iniciante.";
  } else if (score <= 5) {
    title = "Treinador Pokémon";
    message = "Você já conhece vários Pokémons e demonstra uma boa base. Com mais algumas aventuras e descobertas, seu conhecimento ficará ainda maior.";
  } else if (score <= 9) {
    title = "Especialista Pokémon";
    message = "Excelente desempenho! Você conhece muito bem as características, os tipos e as gerações. Está muito perto de alcançar o nível máximo de conhecimento.";
  } else {
    title = "Mestre Pokémon";
    message = "Incrível! Você acertou todas as perguntas. Seu conhecimento sobre os Pokémons é extraordinário. Um verdadeiro Mestre Pokémon!";
  }

  document.querySelector("#trainer-title").textContent = title;
  document.querySelector("#result-message").textContent = message;
  backgroundAudio.pause();
}

// Botão de começar, resetar e avançar.
startButton.addEventListener("click", startGame);
restartButton.addEventListener("click", startGame);
nextButton.addEventListener("click", goToNextQuestion);
