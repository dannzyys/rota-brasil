import { choiceLabels, difficultyChoices, modeNames, modes, parseConfig, parseName, roundLengths } from './game';
import type { Mode, RoundConfig } from './game';
import { photos } from './questions';

export type RankingPlayer = { name: string; points: number; correct: number; rounds: number };
const setupDialog = document.querySelector<HTMLDialogElement>('#setup')!;
const rankingDialog = document.querySelector<HTMLDialogElement>('#ranking')!;
const number = new Intl.NumberFormat('pt-BR');
const themePhotos = { classic: photos.noronha, geography: photos.map, travel: photos.lacerda };
const themeDescriptions = {
  classic: 'Uma mistura dos temas',
  geography: 'Capitais, rios e regiões',
  travel: 'Destinos, natureza e cultura',
};
const skillDescriptions = { adaptive: 'Muda com seus acertos', easy: '100 pts por acerto', medium: '150 pts por acerto', hard: '200 pts por acerto' };

export function escapeText(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]!);
}

export function openSetup(
  config: RoundConfig, name: string, ranked: boolean,
  onStart: (config: RoundConfig, name: string, ranked: boolean, signal: AbortSignal) => Promise<void>,
) {
  setupDialog.innerHTML = `
    <form class="setup-form">
      <div class="modal-heading">
        <h2 id="setup-title">Monte sua rodada</h2>
        <button type="button" class="modal-close" aria-label="Fechar configuração">×</button>
      </div>
      <label class="setup-name" for="player-name">Seu nome ou apelido</label>
      <input id="player-name" name="name" placeholder="Ex. Bia" value="${escapeText(name)}" required minlength="2" maxlength="24" autocomplete="off" autofocus>
      <fieldset>
        <legend>Tema</legend>
        <div class="setup-options setup-themes">
          ${modes.map((mode) => themeChoice(mode, config.mode)).join('')}
        </div>
      </fieldset>
      <fieldset>
        <legend>Dificuldade</legend>
        <div class="setup-options setup-levels">
          ${difficultyChoices.map((choice) => `<label>
            <input type="radio" name="difficulty" value="${choice}" ${config.difficulty === choice ? 'checked' : ''}>
            <span><strong>${choiceLabels[choice]}</strong><small>${skillDescriptions[choice]}</small></span>
          </label>`).join('')}
        </div>
      </fieldset>
      <fieldset>
        <legend>Quantidade de perguntas</legend>
        <div class="setup-options setup-lengths">
          ${roundLengths.map((length) => `<label><input type="radio" name="length" value="${length}" ${config.length === length ? 'checked' : ''}><span><strong>${length}</strong></span></label>`).join('')}
        </div>
      </fieldset>
      <label class="setup-ranking"><input type="checkbox" name="ranked" ${ranked ? 'checked' : ''}>
        <span>Participar do placar global <small>Seu apelido e sua pontuação aparecem para outros jogadores.</small></span>
      </label>
      <button type="submit" class="button button--primary">Iniciar rodada <span aria-hidden="true">→</span></button>
    </form>`;
  const form = setupDialog.querySelector('form')!;
  const input = form.querySelector<HTMLInputElement>('#player-name')!;
  const submit = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const abort = new AbortController();
  setupDialog.addEventListener('close', () => abort.abort(), { once: true });
  form.querySelector('.modal-close')!.addEventListener('click', () => setupDialog.close());
  input.addEventListener('input', () => input.setCustomValidity(''));
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const values = new FormData(form);
    const cleaned = parseName(values.get('name'));
    if (!cleaned) {
      input.setCustomValidity('Digite um apelido de 2 a 24 caracteres. Use letras, números ou espaços.');
      input.reportValidity();
      return;
    }
    const selected = parseConfig({ mode: values.get('mode'), difficulty: values.get('difficulty'), length: Number(values.get('length')) });
    if (!selected || submit.disabled) return;
    submit.disabled = true;
    submit.textContent = 'Preparando a rodada…';
    await onStart(selected, cleaned, values.has('ranked'), abort.signal);
  });
  setupDialog.showModal();
}

function themeChoice(mode: Mode, selected: Mode) {
  return `<label><input type="radio" name="mode" value="${mode}" ${mode === selected ? 'checked' : ''}>
    <span><img src="${themePhotos[mode].src}" alt="" loading="lazy"><strong>${modeNames[mode]}</strong><small>${themeDescriptions[mode]}</small></span></label>`;
}

export async function quizPost<T>(data: object, signal = AbortSignal.timeout(6500)): Promise<T> {
  const response = await fetch('/api/quiz', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal,
  });
  if (!response.ok) throw new Error(`Placar indisponível (${response.status})`);
  return response.json() as Promise<T>;
}

async function refreshRanking(panel: HTMLElement) {
  panel.innerHTML = '<p role="status">Carregando o placar…</p>';
  try {
    const response = await fetch('/api/quiz', { signal: AbortSignal.timeout(6500) });
    if (!response.ok) throw new Error('Ranking request failed');
    const { players } = await response.json() as { players: RankingPlayer[] };
    if (players.length === 0) {
      panel.innerHTML = '<p class="ranking-empty">O placar está vazio. Termine uma rodada para marcar os primeiros pontos.</p>';
      return;
    }
    panel.innerHTML = `<table class="ranking-table">
      <thead><tr><th scope="col">Posição</th><th scope="col">Jogador</th><th scope="col">Partidas</th><th scope="col">Pontos</th></tr></thead>
      <tbody>${players.map((player, i) => `<tr><td><span>${i + 1}</span></td><th scope="row">${escapeText(player.name)}</th><td>${number.format(player.rounds)}</td><td>${number.format(player.points)}</td></tr>`).join('')}</tbody>
    </table>`;
  } catch {
    panel.innerHTML = '<p role="status">O placar está fora do ar.</p><button type="button" class="button button--primary">Tentar de novo</button>';
    panel.querySelector('button')!.addEventListener('click', () => { void refreshRanking(panel); }, { once: true });
  }
}

export function openRanking() {
  rankingDialog.innerHTML = `<div class="modal-heading">
      <h2 id="ranking-title">Placar global</h2>
      <form method="dialog"><button class="modal-close" aria-label="Fechar placar" autofocus>×</button></form>
    </div>
    <p>Os pontos das rodadas concluídas somam no ranking.</p>
    <div class="ranking-panel" aria-live="polite"></div>`;
  rankingDialog.showModal();
  void refreshRanking(rankingDialog.querySelector('.ranking-panel')!);
}
