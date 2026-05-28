const questions = [
  {
    text: 'Qual é a taxa de declínio da extensão do gelo ártico por década desde 1979, segundo o NSIDC?',
    options: ['5%', '13%', '20%', '8%'],
    correct: 1,
  },
  {
    text: 'O que é o efeito albedo no contexto glacial?',
    options: [
      'O aquecimento do oceano profundo causado pelo degelo',
      'A capacidade do gelo de refletir a radiação solar de volta ao espaço',
      'O aumento da salinidade oceânica por fusão de geleiras',
      'A formação de correntes oceânicas polares',
    ],
    correct: 1,
  },
  {
    text: 'Qual satélite forneceu os primeiros dados do NSIDC Sea Ice Index, a partir de 1978?',
    options: ['Hubble Space Telescope', 'Sentinel-2', 'Nimbus-7', 'Landsat-8'],
    correct: 2,
  },
  {
    text: 'O NSIDC (National Snow and Ice Data Center) está localizado em qual país?',
    options: ['Canadá', 'Noruega', 'Estados Unidos', 'Reino Unido'],
    correct: 2,
  },
  {
    text: 'O derretimento acelerado do gelo ártico pode impactar as correntes oceânicas ao:',
    options: [
      'Aumentar a salinidade dos oceanos e acelerar a circulação',
      'Reduzir a salinidade e desacelerar a circulação termoalina',
      'Elevar imediatamente a temperatura das águas profundas',
      'Criar mais correntes quentes no Atlântico Norte',
    ],
    correct: 1,
  },
  {
    text: 'Qual cidade costeira está entre as mais ameaçadas pela elevação do nível do mar?',
    options: ['Madrid', 'Moscou', 'Miami', 'Berlin'],
    correct: 2,
  },
  {
    text: 'O Acordo de Paris estabelece como meta limitar o aquecimento global a:',
    options: [
      '3°C acima dos níveis pré-industriais',
      '1,5°C a 2°C acima dos níveis pré-industriais',
      '2,5°C acima dos níveis pré-industriais',
      '4°C acima dos níveis pré-industriais',
    ],
    correct: 1,
  },
  {
    text: 'Segundo projeções do IPCC, o nível do mar pode subir até quanto até 2100 no cenário mais pessimista?',
    options: ['10 cm', '30 cm', '1 metro', '5 metros'],
    correct: 2,
  },
  {
    text: 'Qual dataset do NSIDC é recomendado para monitoramento da extensão do gelo marinho?',
    options: ['NSIDC-G02135', 'NSIDC-0051', 'NSIDC-1234', 'NSIDC-0001'],
    correct: 1,
  },
  {
    text: 'O IceTrack usa qual modelo matemático para projetar a taxa de degelo glacial?',
    options: [
      'Função linear: A(t) = A₀ − k·t',
      'Função logarítmica: A(t) = A₀ · ln(t)',
      'Função exponencial decrescente: A(t) = A₀ · e^(−k·t)',
      'Função polinomial de grau 2: A(t) = A₀ − k·t²',
    ],
    correct: 2,
  },
];

let current = 0;
let score = 0;
let answered = false;

const startScreen = document.getElementById('quiz-start');
const questionScreen = document.getElementById('quiz-question');
const resultScreen = document.getElementById('quiz-result');
const startBtn = document.getElementById('quiz-start-btn');
const nextBtn = document.getElementById('quiz-next-btn');
const restartBtn = document.getElementById('quiz-restart-btn');
const progressBar = document.getElementById('quiz-progress-bar');
const counterEl = document.getElementById('quiz-counter');
const questionTextEl = document.getElementById('quiz-question-text');
const optionsList = document.getElementById('quiz-options');
const scoreCircle = document.getElementById('quiz-score-circle');
const resultTitle = document.getElementById('quiz-result-title');
const resultText = document.getElementById('quiz-result-text');

function showQuestion() {
  answered = false;
  nextBtn.hidden = true;

  const q = questions[current];
  const pct = (current / questions.length) * 100;

  progressBar.style.width = pct + '%';
  counterEl.textContent = `Pergunta ${current + 1} de ${questions.length}`;
  questionTextEl.textContent = q.text;

  optionsList.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const li = document.createElement('li');
    li.className = 'quiz-option';
    li.setAttribute('role', 'button');
    li.setAttribute('tabindex', '0');
    li.setAttribute('aria-label', `Opção ${String.fromCharCode(65 + idx)}: ${opt}`);
    li.innerHTML = `<span class="quiz-option-letter">${String.fromCharCode(65 + idx)}</span><span class="quiz-option-text">${opt}</span>`;
    li.addEventListener('click', () => selectOption(idx));
    li.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') selectOption(idx);
    });
    optionsList.appendChild(li);
  });
}

function selectOption(idx) {
  if (answered) return;
  answered = true;

  const items = optionsList.querySelectorAll('.quiz-option');
  const correct = questions[current].correct;

  items.forEach((item, i) => {
    item.setAttribute('tabindex', '-1');
    if (i === correct) {
      item.classList.add('quiz-option--correct');
    } else if (i === idx && idx !== correct) {
      item.classList.add('quiz-option--wrong');
    } else {
      item.classList.add('quiz-option--dim');
    }
  });

  if (idx === correct) score++;

  const isLast = current === questions.length - 1;
  nextBtn.textContent = isLast ? 'Ver Resultado' : 'Próxima Pergunta';
  nextBtn.hidden = false;
}

function showResult() {
  questionScreen.hidden = true;
  resultScreen.hidden = false;
  resultScreen.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const pct = Math.round((score / questions.length) * 100);
  scoreCircle.textContent = `${score}/${questions.length}`;
  scoreCircle.setAttribute('aria-label', `Pontuação: ${score} de ${questions.length}`);

  scoreCircle.className = 'quiz-score-circle';
  if (pct >= 80) {
    scoreCircle.classList.add('quiz-score-circle--great');
    resultTitle.textContent = 'Excelente!';
    resultText.textContent = 'Você domina o tema de mudanças climáticas e monitoramento glacial.';
  } else if (pct >= 50) {
    scoreCircle.classList.add('quiz-score-circle--ok');
    resultTitle.textContent = 'Bom trabalho!';
    resultText.textContent = 'Você tem um bom conhecimento sobre o tema. Continue aprendendo!';
  } else {
    scoreCircle.classList.add('quiz-score-circle--low');
    resultTitle.textContent = 'Continue aprendendo!';
    resultText.textContent = 'Explore o IceTrack e os dados do NSIDC para aprofundar seu conhecimento.';
  }
}

function reset() {
  current = 0;
  score = 0;
  answered = false;
  resultScreen.hidden = true;
  questionScreen.hidden = true;
  startScreen.hidden = false;
  startScreen.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

startBtn.addEventListener('click', () => {
  startScreen.hidden = true;
  questionScreen.hidden = false;
  showQuestion();
  questionScreen.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

nextBtn.addEventListener('click', () => {
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

restartBtn.addEventListener('click', reset);
