// Tiny WebAudio bleeps only — no audio files, no network. The context is
// created lazily on the first user gesture so browsers never block it.
let ctx = null;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function beep(freq, seconds, when = 0) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.08, ac.currentTime + when);
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + when + seconds);
  osc.connect(gain).connect(ac.destination);
  osc.start(ac.currentTime + when);
  osc.stop(ac.currentTime + when + seconds);
}

export const sound = {
  correct() { beep(880, 0.12); beep(1318, 0.18, 0.09); },
  wrong() { beep(180, 0.22); },
  finish() { beep(523, 0.14); beep(659, 0.14, 0.12); beep(784, 0.28, 0.24); },
};
