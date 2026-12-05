// The forge orders for Root & Branch. Hand-written for this game.
// Each item: a root, the ONE prefix and ONE suffix that forge the word matching
// the definition, the finished word itself, and two plausible-but-wrong affixes
// per rack. "" means "no affix" (the "-" chip). No proper nouns, no brands.
// The finished word is stored outright because English spelling is irregular
// (move + able = movable, not "moveable"); the game never concatenates parts
// to decide what the word is, it only compares the picked affixes.

export const WORDS = [
  { root: 'port',   pre: '',    suf: 'able',   word: 'portable',     def: 'able to be carried',               preBad: ['re', 'un'],  sufBad: ['ful', 'less'] },
  { root: 'happy',  pre: 'un',  suf: '',       word: 'unhappy',      def: 'not happy; sad',                   preBad: ['re', 'dis'], sufBad: ['ness', 'ly'] },
  { root: 'play',   pre: 're',  suf: '',       word: 'replay',       def: 'to play something again',          preBad: ['un', 'dis'], sufBad: ['ful', 'er'] },
  { root: 'kind',   pre: '',    suf: 'ness',   word: 'kindness',     def: 'the quality of being kind',        preBad: ['un', 're'],  sufBad: ['ful', 'less'] },
  { root: 'help',   pre: '',    suf: 'ful',    word: 'helpful',      def: 'giving help; useful to others',    preBad: ['un', 're'],  sufBad: ['less', 'ness'] },
  { root: 'care',   pre: '',    suf: 'less',   word: 'careless',     def: 'not paying attention',             preBad: ['un', 're'],  sufBad: ['ful', 'ness'] },
  { root: 'agree',  pre: 'dis', suf: '',       word: 'disagree',     def: 'to have a different opinion',      preBad: ['un', 're'],  sufBad: ['ment', 'ly'] },
  { root: 'lock',   pre: 'un',  suf: '',       word: 'unlock',       def: 'to open with a key',               preBad: ['re', 'dis'], sufBad: ['ful', 'ness'] },
  { root: 'friend', pre: '',    suf: 'ship',   word: 'friendship',   def: 'the bond between friends',         preBad: ['un', 're'],  sufBad: ['ness', 'ful'] },
  { root: 'dark',   pre: '',    suf: 'ness',   word: 'darkness',     def: 'the state of having no light',     preBad: ['un', 're'],  sufBad: ['ful', 'ly'] },
  { root: 'quick',  pre: '',    suf: 'ly',     word: 'quickly',      def: 'in a fast way',                    preBad: ['un', 're'],  sufBad: ['ness', 'ful'] },
  { root: 'teach',  pre: '',    suf: 'er',     word: 'teacher',      def: 'a person who teaches others',     preBad: ['un', 're'],  sufBad: ['ness', 'ful'] },
  { root: 'build',  pre: 're',  suf: '',       word: 'rebuild',      def: 'to build something again',         preBad: ['un', 'dis'], sufBad: ['er', 'ness'] },
  { root: 'appear', pre: 'dis', suf: '',       word: 'disappear',    def: 'to go out of sight',               preBad: ['un', 're'],  sufBad: ['ness', 'ly'] },
  { root: 'cover',  pre: 'un',  suf: '',       word: 'uncover',      def: 'to remove a cover from',           preBad: ['re', 'dis'], sufBad: ['ness', 'ful'] },
  { root: 'do',     pre: 're',  suf: '',       word: 'redo',         def: 'to do something again',            preBad: ['un', 'dis'], sufBad: ['ness', 'ful'] },
  { root: 'trust',  pre: '',    suf: 'worthy', word: 'trustworthy',  def: 'able to be trusted',               preBad: ['un', 'dis'], sufBad: ['ful', 'less'] },
  { root: 'enjoy',  pre: '',    suf: 'able',   word: 'enjoyable',    def: 'giving pleasure; fun',             preBad: ['un', 're'],  sufBad: ['ful', 'ment'] },
  { root: 'use',    pre: '',    suf: 'ful',    word: 'useful',       def: 'able to be used; serving a purpose', preBad: ['un', 're'], sufBad: ['less', 'ness'] },
  { root: 'hope',   pre: '',    suf: 'less',   word: 'hopeless',     def: 'with no hope left',                preBad: ['un', 're'],  sufBad: ['ful', 'ness'] },
  { root: 'thank',  pre: '',    suf: 'ful',    word: 'thankful',     def: 'feeling grateful',                 preBad: ['un', 're'],  sufBad: ['less', 'ness'] },
  { root: 'read',   pre: 're',  suf: '',       word: 'reread',       def: 'to read something again',          preBad: ['un', 'dis'], sufBad: ['er', 'ness'] },
  { root: 'move',   pre: '',    suf: 'able',   word: 'movable',      def: 'able to be moved',                 preBad: ['un', 're'],  sufBad: ['ful', 'less'] },
  { root: 'power',  pre: '',    suf: 'ful',    word: 'powerful',     def: 'having great power',               preBad: ['un', 're'],  sufBad: ['less', 'ness'] },
  { root: 'fear',   pre: '',    suf: 'less',   word: 'fearless',     def: 'not afraid at all',                preBad: ['un', 're'],  sufBad: ['ful', 'ness'] },
  { root: 'love',   pre: '',    suf: 'ly',     word: 'lovely',       def: 'beautiful and delightful',         preBad: ['un', 're'],  sufBad: ['ness', 'ful'] },
  { root: 'pack',   pre: 'un',  suf: '',       word: 'unpack',       def: 'to take things out of a bag or box', preBad: ['re', 'dis'], sufBad: ['er', 'ness'] },
  { root: 'safe',   pre: 'un',  suf: '',       word: 'unsafe',       def: 'not safe; dangerous',              preBad: ['re', 'dis'], sufBad: ['ly', 'ness'] },
  { root: 'comfort', pre: '',   suf: 'able',   word: 'comfortable',  def: 'giving comfort; at ease',          preBad: ['un', 'dis'], sufBad: ['ful', 'less'] },
  { root: 'create', pre: '',    suf: 'ive',    word: 'creative',     def: 'able to make new things',          preBad: ['re', 'un'],  sufBad: ['tion', 'or'] },
];

/** A tiny deterministic RNG (mulberry32) so ?seed=N always deals the same orders. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick 10 distinct orders, shuffled, from the word list. */
export function dealOrders(rng) {
  const pool = WORDS.slice();
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 10);
}

/**
 * The chips for one rack: the correct affix, its two distractors, and the
 * "no affix" chip when the correct affix is not already none. Shuffled.
 * Affixes are shown with a hyphen ("-able", "un-"); "" is shown as "—".
 */
export function rackChips(correct, distractors, rng) {
  const chips = [correct, ...distractors];
  if (correct !== '') chips.push('');
  for (let i = chips.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [chips[i], chips[j]] = [chips[j], chips[i]];
  }
  return chips;
}

/** How an affix reads on a chip. */
export function chipLabel(affix, isPrefix) {
  if (affix === '') return '—';
  return isPrefix ? `${affix}-` : `-${affix}`;
}
