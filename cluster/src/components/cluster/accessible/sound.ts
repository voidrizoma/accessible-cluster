// Audible cues, so urgency doesn't depend on sight at all.
// critical: three rising tones, repeated once. warning: one soft tone.
// Browsers only allow audio after a user gesture, so the page creates the
// context when the driver turns sound on.

let ctx: AudioContext | null = null;

export function enableAudio() {
  if (typeof window === 'undefined') return;
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') ctx.resume();
}

function tone(freq: number, start: number, length: number, volume: number) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, ctx.currentTime + start);
  gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(ctx.currentTime + start);
  osc.stop(ctx.currentTime + start + length + 0.05);
}

export function playCue(severity: 'critical' | 'warning') {
  if (!ctx) return;
  if (severity === 'critical') {
    [0, 0.6].forEach((offset) => {
      tone(660, offset, 0.15, 0.25);
      tone(880, offset + 0.17, 0.15, 0.25);
      tone(1100, offset + 0.34, 0.2, 0.25);
    });
  } else {
    tone(520, 0, 0.35, 0.12);
  }
}
