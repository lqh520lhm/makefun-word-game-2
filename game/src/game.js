// The forge rules, kept free of the DOM so they can be tested in plain Node:
// 10 orders per game, 3 attempts per order, 100 points for a forged word,
// -20 for each extra attempt, +10 streak bonus for every correct forge after
// the first in a row. A wrong forge says exactly which part is wrong.
import { dealOrders, rackChips } from './words.js';

export const ORDERS_PER_GAME = 10;
export const ATTEMPTS_PER_ORDER = 3;
export const POINTS_PER_WORD = 100;
export const EXTRA_ATTEMPT_COST = 20;
export const STREAK_BONUS = 10;

export function rankTitle(score) {
  if (score >= 1000) return 'Master Wordsmith';
  if (score >= 750) return 'Journeyman Smith';
  if (score >= 450) return 'Apprentice Forger';
  return 'Word Tinkerer';
}

export function createGame(rng) {
  const orders = dealOrders(rng);
  const state = {
    orders,
    orderIndex: 0,
    score: 0,
    streak: 0,
    forged: 0,
    failed: 0,
    attemptsLeft: ATTEMPTS_PER_ORDER,
    pickedPre: null,
    pickedSuf: null,
    preChips: [],
    sufChips: [],
    feedback: '',
    feedbackKind: '', // '' | 'good' | 'bad' | 'info'
    revealed: false, // the answer was shown after the attempts ran out
    done: false, // this order was forged correctly; waiting for NEXT
    over: false,
  };

  function dealRacks() {
    const order = orders[state.orderIndex];
    state.preChips = rackChips(order.pre, order.preBad, rng);
    state.sufChips = rackChips(order.suf, order.sufBad, rng);
    state.pickedPre = null;
    state.pickedSuf = null;
    state.attemptsLeft = ATTEMPTS_PER_ORDER;
    state.feedback = '';
    state.feedbackKind = '';
    state.revealed = false;
    state.done = false;
  }

  dealRacks();

  return {
    state,

    currentOrder() {
      return orders[state.orderIndex];
    },

    pickPre(value) {
      if (state.over || state.revealed || state.done) return;
      state.pickedPre = value;
    },

    pickSuf(value) {
      if (state.over || state.revealed || state.done) return;
      state.pickedSuf = value;
    },

    /** Forge the picked affixes onto the root. Returns what happened. */
    forge() {
      if (state.over || state.revealed || state.done) return null;
      if (state.pickedPre === null || state.pickedSuf === null) {
        state.feedback = 'Pick one prefix and one suffix first — "—" means no affix.';
        state.feedbackKind = 'info';
        return { ok: false, reason: 'incomplete' };
      }
      const order = orders[state.orderIndex];
      const preOk = state.pickedPre === order.pre;
      const sufOk = state.pickedSuf === order.suf;
      if (preOk && sufOk) {
        const attemptsUsed = ATTEMPTS_PER_ORDER - state.attemptsLeft;
        const points = POINTS_PER_WORD - attemptsUsed * EXTRA_ATTEMPT_COST;
        state.streak += 1;
        const bonus = state.streak > 1 ? (state.streak - 1) * STREAK_BONUS : 0;
        state.score += points + bonus;
        state.forged += 1;
        state.done = true;
        state.feedback = `✓ ${order.word} — forged! +${points}${bonus ? ` (+${bonus} streak)` : ''}`;
        state.feedbackKind = 'good';
        return { ok: true, points, bonus, word: order.word };
      }
      state.attemptsLeft -= 1;
      state.streak = 0;
      const wrong = [];
      if (!preOk) wrong.push('prefix');
      if (!sufOk) wrong.push('suffix');
      const which = wrong.length === 2 ? 'Both parts are wrong' : `The ${wrong[0]} is wrong`;
      if (state.attemptsLeft <= 0) {
        state.failed += 1;
        state.revealed = true;
        state.feedback = `${which}. Out of attempts — the word was ${order.word}.`;
        state.feedbackKind = 'bad';
        return { ok: false, reason: 'out', word: order.word, wrong };
      }
      const left = state.attemptsLeft === 1 ? '1 attempt left' : `${state.attemptsLeft} attempts left`;
      state.feedback = `${which} — try again. ${left}.`;
      state.feedbackKind = 'bad';
      return { ok: false, reason: 'wrong', wrong, attemptsLeft: state.attemptsLeft };
    },

    /** Move to the next order, or finish the game. Returns false when the game is over. */
    next() {
      if (state.orderIndex + 1 >= ORDERS_PER_GAME) {
        state.over = true;
        return false;
      }
      state.orderIndex += 1;
      dealRacks();
      return true;
    },

    rank() {
      return rankTitle(state.score);
    },
  };
}
