// The screenshot scenes behind ?shot=cover|correct|wrong|end. Each one drives
// the real game forward with the real rules, so the frame is what a short game
// really looks like and the same seed always gives the same frame.
import { ORDERS_PER_GAME } from './game.js';

/** Pick a chip value that is wrong for the given side of the current order. */
function wrongPick(game, side) {
  const order = game.currentOrder();
  const chips = side === 'pre' ? game.state.preChips : game.state.sufChips;
  const correct = side === 'pre' ? order.pre : order.suf;
  return chips.find((chip) => chip !== correct);
}

/** Forge the current order correctly, first try. */
function forgeCorrect(game) {
  const order = game.currentOrder();
  game.pickPre(order.pre);
  game.pickSuf(order.suf);
  game.forge();
}

/** Burn all three attempts on the current order with wrong picks. */
function forgeFail(game) {
  const order = game.currentOrder();
  for (let attempt = 0; attempt < 3; attempt += 1) {
    game.pickPre(wrongPick(game, 'pre') ?? order.pre);
    game.pickSuf(wrongPick(game, 'suf') ?? order.suf);
    game.forge();
  }
}

/**
 * Stage `game` into the named scene and return the screen to show:
 * cover = order 1 untouched; correct = order 1 forged right; wrong = order 1
 * forged wrong once; end = a full scripted game (8 forged, 2 failed).
 */
export function stageShot(name, game) {
  if (name === 'correct') {
    forgeCorrect(game);
    return 'play';
  }
  if (name === 'wrong') {
    const order = game.currentOrder();
    game.pickPre(order.pre);
    game.pickSuf(wrongPick(game, 'suf'));
    game.forge();
    return 'play';
  }
  if (name === 'end') {
    // Orders 3 and 7 (1-based) fail; the other eight forge first try.
    for (let index = 0; index < ORDERS_PER_GAME; index += 1) {
      if (index === 2 || index === 6) forgeFail(game);
      else forgeCorrect(game);
      game.next();
    }
    return 'end';
  }
  return 'play';
}
