// Boot and the screens: title, play, end, plus the how-to overlay.
// The game is event-driven DOM, no animation loop. ?seed=N fixes the deal;
// ?shot=cover|correct|wrong|end (with &seed=N) stages that scene instead of
// running the game, paints it twice and sets window.__shotReady.
import { createGame } from './game.js';
import { chipLabel, mulberry32 } from './words.js';
import { stageShot } from './shots.js';
import { sound } from './sound.js';

const BEST_KEY = 'root-and-branch-best';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const game = createGame(mulberry32(seed));
const state = game.state;

const $ = (id) => document.getElementById(id);
const els = {
  title: $('screen-title'), play: $('screen-play'), end: $('screen-end'),
  howto: $('howto'), status: $('status'),
  orderNum: $('order-num'), score: $('score'), streak: $('streak'),
  definition: $('definition'), rootWord: $('root-word'),
  preRack: $('pre-rack'), sufRack: $('suf-rack'),
  preview: $('forge-preview'), feedback: $('feedback'),
  attempts: $('attempts'), forgeBtn: $('forge-btn'), nextBtn: $('next-btn'),
  forgedCount: $('forged-count'), finalScore: $('final-score'),
  rankTitle: $('rank-title'), bestScore: $('best-score'),
  titleBest: $('title-best'),
};

function readBest() {
  try { return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0; } catch { return 0; }
}

function saveBest(value) {
  try { window.localStorage.setItem(BEST_KEY, String(value)); } catch { /* private windows: best lasts this visit only */ }
}

let best = readBest();

function announce(message) { els.status.textContent = message; }

function showScreen(name) {
  for (const key of ['title', 'play', 'end']) els[key].hidden = key !== name;
}

function pickedLabel(value, isPrefix) {
  if (value === null) return '?';
  return chipLabel(value, isPrefix);
}

function renderTop() {
  els.orderNum.textContent = `${state.orderIndex + 1} / 10`;
  els.score.textContent = String(state.score);
  els.streak.textContent = state.streak > 1 ? `🔥 ${state.streak}` : '—';
}

function renderRack(container, chips, picked, isPrefix, onPick) {
  container.replaceChildren();
  chips.forEach((chip) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chip' + (picked === chip ? ' picked' : '');
    button.textContent = chipLabel(chip, isPrefix);
    button.addEventListener('click', () => { onPick(chip); renderPlay(); });
    container.appendChild(button);
  });
}

function renderPlay() {
  const order = game.currentOrder();
  renderTop();
  els.definition.textContent = `“${order.def}”`;
  els.rootWord.textContent = order.root;
  els.preview.textContent = `${pickedLabel(state.pickedPre, true)} + ${order.root} + ${pickedLabel(state.pickedSuf, false)}`;
  renderRack(els.preRack, state.preChips, state.pickedPre, true, (v) => game.pickPre(v));
  renderRack(els.sufRack, state.sufChips, state.pickedSuf, false, (v) => game.pickSuf(v));
  els.attempts.textContent = '●'.repeat(state.attemptsLeft) + '○'.repeat(3 - state.attemptsLeft);
  els.feedback.textContent = state.feedback;
  els.feedback.className = 'feedback' + (state.feedbackKind ? ` ${state.feedbackKind}` : '');
  els.forgeBtn.hidden = state.revealed || state.done;
  els.nextBtn.hidden = !state.revealed && !state.done;
  els.nextBtn.textContent = state.orderIndex + 1 >= 10 ? 'SEE RESULTS' : 'NEXT ORDER →';
}

function renderEnd() {
  renderTop();
  els.forgedCount.textContent = `${state.forged} / 10`;
  els.finalScore.textContent = String(state.score);
  els.rankTitle.textContent = game.rank();
  if (state.score > best) { best = state.score; saveBest(best); }
  els.bestScore.textContent = String(best);
}

function startGame() {
  showScreen('play');
  renderPlay();
  announce(`Order 1 of 10. Definition: ${game.currentOrder().def}`);
}

function forge() {
  const result = game.forge();
  if (!result) return;
  if (result.ok) sound.correct();
  else if (result.reason === 'wrong' || result.reason === 'out') sound.wrong();
  renderPlay();
  announce(state.feedback);
}

function nextOrder() {
  if (game.next()) {
    renderPlay();
    announce(`Order ${state.orderIndex + 1} of 10. Definition: ${game.currentOrder().def}`);
  } else {
    sound.finish();
    renderEnd();
    showScreen('end');
    announce(`Workshop closed. ${state.forged} words forged, score ${state.score}, rank ${game.rank()}.`);
  }
}

els.forgeBtn.addEventListener('click', forge);
els.nextBtn.addEventListener('click', nextOrder);
$('start-btn').addEventListener('click', () => { sound.correct(); startGame(); });
$('again-btn').addEventListener('click', () => window.location.reload());
$('howto-btn').addEventListener('click', () => { els.howto.hidden = false; });
$('howto-close').addEventListener('click', () => { els.howto.hidden = true; });
$('howto-open-play').addEventListener('click', () => { els.howto.hidden = false; });

document.addEventListener('keydown', (event) => {
  if (!els.play.hidden) {
    if (event.key >= '1' && event.key <= '4') {
      const chip = state.preChips[Number(event.key) - 1];
      if (chip !== undefined) { game.pickPre(chip); renderPlay(); }
    } else if (event.key >= '5' && event.key <= '8') {
      const chip = state.sufChips[Number(event.key) - 5];
      if (chip !== undefined) { game.pickSuf(chip); renderPlay(); }
    } else if (event.key === 'Enter' && !state.revealed && !state.done) {
      forge();
    } else if ((event.key === 'Enter' || event.key.toLowerCase() === 'n') && (state.revealed || state.done)) {
      nextOrder();
    }
  } else if (!els.title.hidden && event.key === 'Enter') {
    startGame();
  } else if (!els.end.hidden && event.key === 'Enter') {
    window.location.reload();
  }
  if (event.key === 'Escape') els.howto.hidden = true;
});

function runShot(name) {
  const screen = stageShot(name, game);
  if (screen === 'end') { renderEnd(); showScreen('end'); }
  else { renderPlay(); showScreen('play'); }
  announce(state.feedback || `Root and Branch. Order ${state.orderIndex + 1} of 10.`);
  let painted = 0;
  function paint() {
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

if (shot) {
  runShot(shot);
} else {
  els.titleBest.textContent = best > 0 ? `Best score: ${best}` : '';
  showScreen('title');
  announce('Root and Branch. Forge the word the order asks for. Press Enter or Start to play.');
}
