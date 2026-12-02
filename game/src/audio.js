const phrases = {
  plant: [390, 525],
  water: [690, 560, 430],
  harvest: [440, 554, 659, 880],
  shoo: [650, 380],
  day: [330, 440, 587],
};

let audio;
export function playSound(name) {
  if (!name || !window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === 'suspended') audio.resume().catch(() => {});
  phrases[name].forEach((frequency, index) => {
    const start = audio.currentTime + .066 * index;
    const voice = audio.createOscillator();
    const envelope = audio.createGain();
    voice.type = name === 'water' ? 'sine' : 'triangle';
    voice.frequency.setValueAtTime(frequency, start);
    envelope.gain.setValueAtTime(.001, start);
    envelope.gain.exponentialRampToValueAtTime(.035, start + .015);
    envelope.gain.exponentialRampToValueAtTime(.001, start + .14);
    voice.connect(envelope).connect(audio.destination);
    voice.start(start);
    voice.stop(start + .15);
  });
}
