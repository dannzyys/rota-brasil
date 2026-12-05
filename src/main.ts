import './style.css';
import { photos, questions } from './questions';
import type { Photo } from './questions';
import { choiceLabels, createRound, difficultyLabels, modeNames, quizVersion, readHistory, rememberQuestion } from './game';
import type { Mode, RoundConfig, RoundQuestion } from './game';
import { escapeText, openRanking, openSetup, quizPost } from './session';
import type { RankingPlayer } from './session';

type Answer = { choice: string; correct: boolean; index: number };
type Ticket = { seed: number; recent: number[]; ticket: string };
type PendingScore = {
  ticket: string; choices: number[]; state: 'ready' | 'sending' | 'saved' | 'failed';
  total?: number; earned?: number;
};

const carousel: Photo[] = [photos.noronha, photos.iguacu, photos.lencois];
const number = new Intl.NumberFormat('pt-BR');
const app = document.querySelector<HTMLDivElement>('#app')!;
const help = document.querySelector<HTMLDialogElement>('#help')!;
const leave = document.querySelector<HTMLDialogElement>('#leave')!;
const setup = document.querySelector<HTMLDialogElement>('#setup')!;
const historyKey = 'rota-brasil:perguntas-recentes';
const profileKey = 'rota-brasil:perfil';

let screen: 'home' | 'game' | 'reveal' | 'result' = 'home';
let config: RoundConfig = { mode: 'classic', difficulty: 'adaptive', length: 12 };
let quiz: ReturnType<typeof createRound>;
let playerName = '';
let ranked = true;
let playerId: string = crypto.randomUUID();
try {
  const stored = JSON.parse(localStorage.getItem(profileKey) ?? '{}');
  if (typeof stored.id === 'string') playerId = stored.id;
  if (typeof stored.name === 'string') playerName = stored.name;
  if (typeof stored.ranked === 'boolean') ranked = stored.ranked;
} catch {
  // Private browsing can restrict local storage.
}
let round: RoundQuestion[] = [];
let currentTicket: string | undefined;
let pendingScore: PendingScore | undefined;
let revealTimer: number | undefined;
let history: string[] = loadHistory();
let responses: Answer[] = [];
let index = 0;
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
  const question = quiz.next(questions);
  round.push(question);
  const savedHistory = loadHistory();
  history = rememberQuestion(savedHistory.length ? savedHistory : history, question.prompt);
  try {
    localStorage.setItem(historyKey, JSON.stringify(history));
  } catch {
    // O histórico continua disponível enquanto a aba estiver aberta.
  }
}

function recordKey() {
  return `rota-brasil:record:v2:${config.mode}:${config.difficulty}:${config.length}`;
}

function bestScore() {
  try {
    return Number(localStorage.getItem(recordKey())) || 0;
  } catch {
    return 0;
  }
}

function saveBest() {
  const previous = bestScore();
  const newRecord = quiz.score > previous;
  if (newRecord) {
    try {
      localStorage.setItem(recordKey(), String(quiz.score));
    } catch {
      // A rodada funciona mesmo com armazenamento indisponível.
    }
  }
  return { record: Math.max(quiz.score, previous), newRecord };
}

function header() {
  return `
    <header class="site-header wrap">
      <a class="brand" href="/" aria-label="Rota Brasil, início" data-action="home">
        <img src="/rota-logo.png" alt="" width="44" height="44">
        <span>Rota<span class="brand-space"> Brasil</span></span>
      </a>
      <nav aria-label="Informações do quiz">
        <button type="button" class="help-link rank-link" data-action="ranking">Placar global</button>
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
  return `
    <button class="mode-card mode-card--${value}" type="button" data-play="${value}">
      <span class="mode-photo"><img src="${photo.src}" alt="" loading="lazy"></span>
      <span class="mode-copy">
        <strong>${modeNames[value]}</strong>
        <span>${description}</span>
      </span>
      <span class="mode-link" aria-hidden="true">›</span>
    </button>`;
}

function renderHome(focus = false) {
  window.clearTimeout(revealTimer);
  screen = 'home';
  app.innerHTML = `${header()}
    <main class="wrap home">
      <section class="hero" aria-labelledby="home-title">
        <div class="hero-copy">
          <p class="overline"><span></span> Teste seus conhecimentos</p>
          <h1 id="home-title" tabindex="-1">Você conhece<br> <em>o Brasil?</em></h1>
          <p class="intro">De 8 a 20 perguntas sobre o Brasil. Escolha o tema, acerte em sequência e some pontos no placar global.</p>
          <div class="hero-actions">
            <button type="button" class="button button--primary" data-play="classic">Começar quiz</button>
            <button type="button" class="text-button" data-action="ranking">Ver placar</button>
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
          ${modeCard('travel', photos.lacerda, 'Pontos turísticos, natureza e cultura brasileira.')}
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

async function startRound(selected: RoundConfig, name: string, inRanking: boolean, signal: AbortSignal) {
  let seed = crypto.getRandomValues(new Uint32Array(1))[0];
  let recent = loadHistory();
  if (!recent.length) recent = history;
  let ticket: string | undefined;
  if (inRanking) {
    try {
      const session = await quizPost<Ticket>({
        action: 'start', version: quizVersion, player: playerId, name, config: selected,
        recent: recent.map((prompt) => questions.findIndex((item) => item.prompt === prompt)).filter((i) => i >= 0),
      }, AbortSignal.any([signal, AbortSignal.timeout(5000)]));
      seed = session.seed;
      recent = session.recent.map((i) => questions[i].prompt);
      ticket = session.ticket;
    } catch {
      if (signal.aborted) return;
    }
  }
  if (signal.aborted) return;
  playerName = name;
  ranked = inRanking;
  currentTicket = ticket;
  pendingScore = undefined;
  config = selected;
  try {
    localStorage.setItem(profileKey, JSON.stringify({ id: playerId, name, ranked }));
  } catch {
    // The current tab can still finish the round.
  }
  setup.close();
  round = [];
  quiz = createRound(config, seed, recent);
  responses = [];
  index = 0;
  appendQuestion();
  renderQuestion();
}

function progress() {
  return `<ol class="progress" style="--steps: ${config.length}" aria-label="Andamento da rodada">
    ${Array.from({ length: config.length }, (_, i) => {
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
      <div><span>Pontuação</span><strong id="score">${number.format(quiz.score)}</strong></div>
      <div><span>Sequência</span><strong id="streak">${quiz.streak}<small> ${quiz.streak === 1 ? 'acerto' : 'acertos'}</small></strong></div>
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
        <span>${escapeText(playerName)} <span aria-hidden="true">·</span> ${modeNames[config.mode]}${ranked && !currentTicket ? ' · Rodada local' : ''}</span>
      </div>
      <div class="game-grid">
        <section class="question-panel" aria-labelledby="question-title">
          <div class="question-meta">
            <span>Pergunta ${formatCount(index + 1)} de ${formatCount(config.length)}</span>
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
              ${index + 1 === config.length ? 'Ver resultado' : 'Próxima pergunta'}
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
  const { correct, points } = quiz.answer(question, choiceIndex);
  responses.push({ choice, correct, index: choiceIndex });
  if (index + 1 === config.length && currentTicket) {
    pendingScore = { ticket: currentTicket, choices: responses.map((item) => item.index), state: 'ready' };
    void publishRound(pendingScore);
  }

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
  const scoreLabel = document.querySelector('#score')!;
  scoreLabel.textContent = number.format(quiz.score);
  if (correct && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    scoreLabel.animate([{ transform: 'translateY(5px)', opacity: .55 }, { transform: 'none', opacity: 1 }], { duration: 270, easing: 'ease-out' });
  }
  document.querySelector('#streak')!.innerHTML = `${quiz.streak}<small> ${quiz.streak === 1 ? 'acerto' : 'acertos'}</small>`;
  document.querySelector('#feedback')!.innerHTML = `
    <div class="feedback ${correct ? 'is-right' : 'is-wrong'}">
      <div class="feedback-title"><strong>${correct ? 'Acertou!' : `Resposta correta: ${question.answer}`}</strong>
        ${correct ? `<span>+${points} pts</span>` : ''}
      </div>
      <p>${question.explanation}</p>
    </div>`;
  const photo = photos[question.photo];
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
  if (screen !== 'game' || !responses[index]) return;
  if (index + 1 === config.length) return beginReveal();
  index++;
  appendQuestion();
  renderQuestion();
}

function beginReveal() {
  screen = 'reveal';
  app.innerHTML = `${header()}<main class="wrap result">
    <section class="suspense" aria-labelledby="suspense-title">
      <div class="suspense-orbit" aria-hidden="true"><span></span><span></span><img src="/rota-logo.png" alt=""></div>
      <h1 id="suspense-title" tabindex="-1">Apurando seus acertos</h1>
      <div class="suspense-meter" aria-hidden="true"></div>
      <button type="button" class="text-button" data-action="reveal">Mostrar agora</button>
    </section>
  </main>`;
  moveTo('#suspense-title');
  const motionReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  revealTimer = window.setTimeout(renderResult, motionReduced ? 1100 : 1550);
}

function renderRankStatus() {
  const status = document.querySelector('#rank-status');
  if (!status) return;
  if (pendingScore?.state === 'failed') {
    status.innerHTML = 'O placar ainda não recebeu seus pontos. <button type="button" class="text-button" data-action="retry-score">Tentar de novo</button>';
  } else if (pendingScore?.state === 'saved') {
    status.textContent = `+${number.format(pendingScore.earned!)} no placar global. Seu total é ${number.format(pendingScore.total!)} pts.`;
  } else if (pendingScore) {
    status.textContent = 'Somando os pontos no placar global…';
  } else if (ranked) {
    status.textContent = 'Esta rodada ficou fora do placar global porque a conexão falhou.';
  }
}

async function publishRound(pending: PendingScore) {
  if (pending.state === 'sending' || pending.state === 'saved') return;
  pending.state = 'sending';
  if (pendingScore === pending) renderRankStatus();
  try {
    const { total, earned } = await quizPost<{ total: RankingPlayer; earned: number }>({
      action: 'finish', ticket: pending.ticket, choices: pending.choices,
    });
    pending.state = 'saved';
    pending.total = total.points;
    pending.earned = earned;
  } catch {
    pending.state = 'failed';
  }
  if (pendingScore === pending) renderRankStatus();
}

function renderResult() {
  window.clearTimeout(revealTimer);
  screen = 'result';
  const { record, newRecord } = saveBest();
  const correct = quiz.correct;
  const heading = correct === config.length ? 'Rodada perfeita!' : correct / config.length >= .7 ? 'Mandou bem!' : 'Seu resultado';
  const image = photos[round[round.length - 1].photo];
  const totals = new Map<string, { correct: number; total: number }>();
  round.forEach((question, i) => {
    const topic = config.mode === 'geography' ? question.topic ?? question.category : question.category;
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
          <p class="overline"><span></span> ${escapeText(playerName)} · ${modeNames[config.mode]} · ${choiceLabels[config.difficulty]}</p>
          <h1 id="result-title" tabindex="-1">${heading}</h1>
          <p class="result-count"><strong>${correct}</strong> de ${config.length} acertos</p>
          <dl class="result-stats">
            <div><dt>Pontos</dt><dd>${number.format(quiz.score)}</dd></div>
            <div><dt>Maior sequência</dt><dd>${quiz.bestStreak}</dd></div>
            <div><dt>${newRecord ? 'Novo recorde' : 'Recorde local'}</dt><dd>${number.format(record)}</dd></div>
          </dl>
          <p id="rank-status" class="rank-status" role="status"></p>
          <div class="result-actions">
            <button type="button" class="button button--primary" data-play="${config.mode}">Jogar novamente</button>
            <button type="button" class="text-button" data-action="ranking">Ver placar global</button>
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
  renderRankStatus();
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
  if (target.dataset.play) return openSetup({ ...config, mode: target.dataset.play as Mode }, playerName, ranked, startRound);
  if (target.dataset.answer !== undefined) return answer(Number(target.dataset.answer));
  switch (target.dataset.action) {
    case 'home':
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      returnHome();
      break;
    case 'help': help.showModal(); break;
    case 'ranking': openRanking(); break;
    case 'leave': returnHome(); break;
    case 'prev-slide': changeSlide(-1); break;
    case 'next-slide': changeSlide(1); break;
    case 'next': nextQuestion(); break;
    case 'reveal': if (screen === 'reveal') renderResult(); break;
    case 'retry-score': if (pendingScore) void publishRound(pendingScore); break;
  }
});

document.addEventListener('keydown', (event) => {
  if (screen !== 'game' || document.querySelector('dialog[open]') || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  if (/^[1-4]$/.test(event.key) && !responses[index]) {
    event.preventDefault();
    answer(Number(event.key) - 1);
  }
});

renderHome();
