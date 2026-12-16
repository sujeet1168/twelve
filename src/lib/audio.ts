/**
 * Synthesizes a brief filtered white-noise atomizer mist burst using the
 * Web Audio API when triggered by a user gesture.
 */
export function playAtomizerHiss(): void {
  if (typeof window === "undefined") return;

  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) return;

    const actx = new AudioCtx();
    const bufferSize = Math.floor(actx.sampleRate * 0.24);
    const buffer = actx.createBuffer(1, bufferSize, actx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }

    const noise = actx.createBufferSource();
    noise.buffer = buffer;

    const filter = actx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 4200;
    filter.Q.value = 1.4;

    const gain = actx.createGain();
    gain.gain.value = 0.14;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(actx.destination);
    noise.onended = () => {
      void actx.close().catch(() => {});
    };
    noise.start();
  } catch {
    // Ignore audio context restrictions cleanly.
  }
}
