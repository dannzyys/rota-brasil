import './style.css';
import { photos, questions } from './questions';
import type { Photo } from './questions';
import { adjustDifficulty, buildRoute, difficultyLabels, drawQuestion, readHistory, rememberQuestion, roundSize as total, scoreAnswer, startingDifficulty } from './game';
import type { DifficultyState, Mode, RoundQuestion, Slot } from './game';

type Response = { choice: string; correct: boolean };

const modeNames: Record<Mode, string> = {
  classic: 'Teste geral',
  geography: 'Só geografia',
};
const carousel: Photo[] = [photos.noronha, photos.iguacu, photos.lencois];
const number = new Intl.NumberFormat('pt-BR');
const app = document.querySelector<HTMLDivElement>('#app')!;
const help = document.querySelector<HTMLDialogElement>('#help')!;
const leave = document.querySelector<HTMLDialogElement>('#leave')!;
const historyKey = 'rota-brasil:perguntas-recentes';

let screen: 'home' | 'game' | 'result' = 'home';
let mode: Mode = 'classic';
let round: RoundQuestion[] = [];
let route: Slot[] = [];
let difficulty: DifficultyState = { level: startingDifficulty, run: 0 };
let history: string[] = loadHistory();
let responses: Response[] = [];
let index = 0;
let score = 0;
let streak = 0;
let bestStreak = 0;
let slide = 0;

function formatCount(value: number) {
  return String(value).padStart(2, '0');
}

function loadHistory() {
  try {
    return readHistory(localStorage.getItem(historyKey));
  } catch {
    return [];
  }
}

function appendQuestion() {
  const played = new Set(round.map(({ prompt }) => prompt));
  const savedHistory = loadHistory();
  if (savedHistory.length) history = savedHistory;
  const question = drawQuestion(questions, route[index], difficulty.level, played, history);
  round.push(question);
  history = rememberQuestion(history, question.prompt);
  try {
    localStorage.setItem(historyKey, JSON.stringify(history));
  } catch {
    // O histórico continua disponível enquanto a aba estiver aberta.
  }
}

function bestScore(currentMode: Mode) {
  try {
    return Number(localStorage.getItem(`rota-brasil:record:${currentMode}`)) || 0;
  } catch {
    return 0;
  }
}

function saveBest() {
  const previous = bestScore(mode);
  const newRecord = score > previous;
  if (newRecord) {
    try {
      localStorage.setItem(`rota-brasil:record:${mode}`, String(score));
    } catch {
      // A rodada funciona mesmo com armazenamento indisponível.
    }
  }
  return { record: Math.max(score, previous), newRecord };
}

function header() {
  return `
    <header class="site-header wrap">
      <a class="brand" href="/" aria-label="Rota Brasil, início" data-action="home">
        <img src="/rota-logo.png" alt="" width="44" height="44">
        <span>Rota<span class="brand-space"> Brasil</span></span>
      </a>
      <nav aria-label="Informações do quiz">
        <button type="button" class="help-link" data-action="help">
          <span class="help-icon" aria-hidden="true">?</span> Como jogar
        </button>
      </nav>
    </header>`;
}

function gallerySlide() {
  const photo = carousel[slide];
  return `
    <figure class="hero-image">
      <img src="${photo.src}" alt="${photo.alt}" fetchpriority="high">
      <figcaption><strong>${photo.title}</strong><span>${photo.region}</span></figcaption>
    </figure>`;
}

function modeCard(value: Mode, photo: Photo, description: string) {
  const record = bestScore(value);
  return `
    <button class="mode-card mode-card--${value}" type="button" data-play="${value}">
      <span class="mode-photo"><img src="${photo.src}" alt="" loading="lazy"></span>
      <span class="mode-copy">
        <strong>${modeNames[value]}</strong>
        <span>${description}</span>
        ${record ? `<small>Recorde: ${number.format(record)} pts</small>` : ''}
      </span>
      <span class="mode-link" aria-hidden="true">›</span>
    </button>`;
}

function renderHome(focus = false) {
  screen = 'home';
  app.innerHTML = `${header()}
    <main class="wrap home">
      <section class="hero" aria-labelledby="home-title">
        <div class="hero-copy">
          <p class="overline"><span></span> Teste seus conhecimentos</p>
          <h1 id="home-title" tabindex="-1">Você conhece<br> <em>o Brasil?</em></h1>
          <p class="intro">Teste o que você sabe sobre o Brasil em oito perguntas. A rodada começa fácil e o nível muda conforme você responde.</p>
          <div class="hero-actions">
            <button type="button" class="button button--primary" data-play="classic">Começar quiz</button>
            <span class="time-label">Cerca de 3 min</span>
          </div>
        </div>
        <div class="hero-gallery" aria-label="Destinos brasileiros">
          <div id="gallery-slide" aria-live="polite">${gallerySlide()}</div>
          <div class="gallery-actions">
            <button type="button" data-action="prev-slide" aria-label="Foto anterior">‹</button>
            <button type="button" data-action="next-slide" aria-label="Próxima foto">›</button>
          </div>
        </div>
      </section>
      <section class="modes" aria-labelledby="mode-title">
        <h2 id="mode-title">Escolha seu quiz</h2>
        <div class="mode-grid">
          ${modeCard('classic', photos.pelourinho, 'Geografia, natureza, cultura e destinos.')}
          ${modeCard('geography', photos.map, 'Capitais, fronteiras, rios e regiões do Brasil.')}
        </div>
      </section>
    </main>
    <footer class="wrap site-footer"><a href="/creditos.html">Créditos fotográficos</a></footer>`;
  if (focus) moveTo('#home-title');
}

function changeSlide(offset: number) {
  slide = (slide + offset + carousel.length) % carousel.length;
  document.querySelector('#gallery-slide')!.innerHTML = gallerySlide();
}

function startRound(nextMode: Mode) {
  mode = nextMode;
  round = [];
  route = buildRoute(mode);
  difficulty = { level: startingDifficulty, run: 0 };
  responses = [];
  index = 0;
  score = 0;
  streak = 0;
  bestStreak = 0;
  appendQuestion();
  renderQuestion();
}

function progress() {
  return `<ol class="progress" aria-label="Andamento da rodada">
    ${route.map((_, i) => {
      const response = responses[i];
      const className = response ? (response.correct ? 'is-right' : 'is-wrong') : i === index ? 'is-current' : '';
      const label = response ? (response.correct ? 'correta' : 'incorreta') : i === index ? 'atual' : 'pendente';
      return `<li class="${className}" aria-label="Pergunta ${i + 1}, ${label}"></li>`;
    }).join('')}
  </ol>`;
}

function itinerary() {
  return `<div class="route-board">
    <div class="route-lines" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="route-mark" aria-hidden="true"><img src="/rota-logo.png" alt="" width="88" height="88"></div>
    <div class="route-stats">
      <div><span>Pontuação</span><strong id="score">${number.format(score)}</strong></div>
      <div><span>Sequência</span><strong id="streak">${streak}<small> ${streak === 1 ? 'acerto' : 'acertos'}</small></strong></div>
    </div>
  </div>`;
}

function renderQuestion() {
  screen = 'game';
  const question = round[index];
  app.innerHTML = `${header()}
    <main class="wrap game">
      <div class="game-toolbar">
        <button type="button" class="text-button" data-action="leave">Sair da rodada</button>
        <span>${modeNames[mode]}</span>
      </div>
      <div class="game-grid">
        <section class="question-panel" aria-labelledby="question-title">
          <div class="question-meta">
            <span>Pergunta ${formatCount(index + 1)} de ${formatCount(total)}</span>
            <div class="question-labels">
              <span class="topic">${question.topic ?? question.category}</span>
              <span class="level" data-level="${question.level}" aria-label="Nível ${difficultyLabels[question.level]}">${difficultyLabels[question.level]}</span>
            </div>
          </div>
          <div id="progress">${progress()}</div>
          <div class="question-body">
            <h1 id="question-title" tabindex="-1">${question.prompt}</h1>
            <div class="answers" role="group" aria-label="Alternativas">
              ${question.options.map((option, i) => `
                <button type="button" class="answer" data-answer="${i}" style="--item: ${i}">
                  <span class="answer-key" aria-hidden="true">${i + 1}</span>
                  <span>${option}</span>
                  <span class="answer-state"></span>
                </button>`).join('')}
            </div>
          </div>
          <div id="feedback" aria-live="polite" aria-atomic="true"></div>
          <div id="mobile-reveal"></div>
          <div class="game-controls">
            <span class="key-help">Teclas <kbd>1</kbd> a <kbd>4</kbd> para responder</span>
            <button type="button" id="next" class="button button--primary" data-action="next" hidden>
              ${index + 1 === total ? 'Ver resultado' : 'Próxima pergunta'}
            </button>
          </div>
        </section>
        <aside class="game-aside" aria-label="Placar da rodada">
          ${itinerary()}
          <div id="reveal"></div>
        </aside>
      </div>
    </main>`;
  moveTo('#question-title');
}

function answer(choiceIndex: number) {
  if (screen !== 'game' || responses[index]) return;
  const question = round[index];
  const choice = question.options[choiceIndex];
  if (choice === undefined) return;
  const correct = choice === question.answer;
  difficulty = adjustDifficulty(difficulty, correct);
  const earned = scoreAnswer(correct, streak);
  streak = earned.streak;
  bestStreak = Math.max(streak, bestStreak);
  const { points } = earned;
  score += points;
  responses.push({ choice, correct });

  document.querySelectorAll<HTMLButtonElement>('[data-answer]').forEach((option, i) => {
    option.disabled = true;
    const isAnswer = question.options[i] === question.answer;
    const isMistake = !correct && i === choiceIndex;
    if (isAnswer || isMistake) {
      option.classList.add(isAnswer ? 'is-right' : 'is-wrong');
      option.querySelector('.answer-state')!.textContent = isAnswer ? '✓' : '×';
      option.setAttribute('aria-label', `${question.options[i]}, ${isAnswer ? 'resposta correta' : 'sua resposta, incorreta'}`);
    }
  });

  document.querySelector('#progress')!.innerHTML = progress();
  document.querySelector('#score')!.textContent = number.format(score);
  document.querySelector('#streak')!.innerHTML = `${streak}<small> ${streak === 1 ? 'acerto' : 'acertos'}</small>`;
  document.querySelector('#feedback')!.innerHTML = `
    <div class="feedback ${correct ? 'is-right' : 'is-wrong'}">
      <div class="feedback-title"><strong>${correct ? 'Acertou!' : `Resposta correta: ${question.answer}`}</strong>
        ${correct ? `<span>+${points} pts</span>` : ''}
      </div>
      <p>${question.explanation}</p>
    </div>`;
  const photo = question.photo;
  const reveal = `
    <figure class="reveal-photo${photo === photos.map ? ' map-photo' : ''}">
      <img src="${photo.src}" alt="${photo.alt}">
      <figcaption><strong>${photo.title}</strong><span>${photo.region}</span></figcaption>
    </figure>`;
  document.querySelector('#reveal')!.innerHTML = reveal;
  document.querySelector('#mobile-reveal')!.innerHTML = reveal;
  const next = document.querySelector<HTMLButtonElement>('#next')!;
  next.hidden = false;
  next.focus({ preventScroll: true });
}

function nextQuestion() {
  if (!responses[index]) return;
  if (index + 1 === total) return renderResult();
  index++;
  appendQuestion();
  renderQuestion();
}

function renderResult() {
  screen = 'result';
  const { record, newRecord } = saveBest();
  const correct = responses.filter((response) => response.correct).length;
  const heading = correct === total ? 'Rodada perfeita!' : correct >= 6 ? 'Mandou bem!' : 'Seu resultado';
  const image = round[round.length - 1].photo;
  const totals = new Map<string, { correct: number; total: number }>();
  round.forEach((question, i) => {
    const topic = mode === 'geography' ? question.topic ?? question.category : question.category;
    const result = totals.get(topic) ?? { correct: 0, total: 0 };
    totals.set(topic, { correct: result.correct + Number(responses[i].correct), total: result.total + 1 });
  });
  const review = round.map((question, i) => {
    const response = responses[i];
    return `<details>
      <summary><span class="review-status ${response.correct ? 'is-right' : 'is-wrong'}" aria-label="${response.correct ? 'Correta' : 'Incorreta'}">${response.correct ? '✓' : '×'}</span>${question.prompt}</summary>
      <div class="review-copy">
        ${!response.correct ? `<p>Sua resposta: ${response.choice}</p>` : ''}
        <p><strong>Resposta certa:</strong> ${question.answer}</p>
        <p>${question.explanation}</p>
      </div>
    </details>`;
  }).join('');

  app.innerHTML = `${header()}
    <main class="wrap result">
      <section class="result-board" aria-labelledby="result-title">
        <div class="result-copy">
          <p class="overline"><span></span> ${modeNames[mode]}</p>
          <h1 id="result-title" tabindex="-1">${heading}</h1>
          <p class="result-count"><strong>${correct}</strong> de ${total} acertos</p>
          <dl class="result-stats">
            <div><dt>Pontos</dt><dd>${number.format(score)}</dd></div>
            <div><dt>Maior sequência</dt><dd>${bestStreak}</dd></div>
            <div><dt>${newRecord ? 'Novo recorde' : 'Recorde'} </dt><dd>${number.format(record)}</dd></div>
          </dl>
          <div class="result-actions">
            <button type="button" class="button button--primary" data-play="${mode}">Jogar novamente</button>
            <button type="button" class="text-button" data-action="home">Voltar ao início</button>
          </div>
        </div>
        <figure class="result-image${image === photos.map ? ' map-photo' : ''}">
          <img src="${image.src}" alt="${image.alt}">
          <figcaption><strong>${image.title}</strong><span>${image.region}</span></figcaption>
        </figure>
      </section>
      <section class="topic-results" aria-labelledby="topics-title">
        <h2 id="topics-title">Acertos por tema</h2>
        <dl>${[...totals.entries()].map(([topic, result]) =>
          `<div><dt>${topic}</dt><dd>${result.correct} de ${result.total}</dd></div>`).join('')}</dl>
      </section>
      <section class="review" aria-labelledby="review-title">
        <h2 id="review-title">Revise suas respostas</h2>
        ${review}
      </section>
    </main>`;
  moveTo('#result-title');
}

function moveTo(selector: string) {
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.querySelector<HTMLElement>(selector)?.focus({ preventScroll: true });
}

function returnHome() {
  if (screen !== 'game' || responses.length === 0) {
    renderHome(true);
    return;
  }
  leave.returnValue = '';
  leave.showModal();
}

leave.addEventListener('close', () => {
  if (leave.returnValue === 'discard') renderHome(true);
});

app.addEventListener('click', (event) => {
  const target = (event.target as Element).closest<HTMLElement>('[data-action], [data-play], [data-answer]');
  if (!target) return;
  if (target.dataset.play) return startRound(target.dataset.play as Mode);
  if (target.dataset.answer !== undefined) return answer(Number(target.dataset.answer));
  switch (target.dataset.action) {
    case 'home':
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      returnHome();
      break;
    case 'help': help.showModal(); break;
    case 'leave': returnHome(); break;
    case 'prev-slide': changeSlide(-1); break;
    case 'next-slide': changeSlide(1); break;
    case 'next': nextQuestion(); break;
  }
});

document.addEventListener('keydown', (event) => {
  if (screen !== 'game' || help.open || leave.open || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  if (/^[1-4]$/.test(event.key) && !responses[index]) {
    event.preventDefault();
    answer(Number(event.key) - 1);
  }
});

renderHome();
