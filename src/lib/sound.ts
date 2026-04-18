export class MuseumAmbience {
  private ctx: AudioContext | null = null;
  private isPlaying = false;

  start() {
    if (this.isPlaying) return;
    this.ctx = new AudioContext();

    // Brown noise — warm, low rumble
    const bufferSize = 2 * this.ctx.sampleRate;
    const buffer = this.ctx.createBuffer(2, bufferSize, this.ctx.sampleRate);

    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 3.5;
      }
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    // Low-pass filter for deep warmth
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 180;
    filter.Q.value = 0.7;

    // Subtle gain
    const gain = this.ctx.createGain();
    gain.gain.value = 0.06;

    // Slow LFO for breathing effect
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 0.015;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    lfo.start();

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    source.start();

    this.isPlaying = true;
  }

  stop() {
    if (!this.isPlaying || !this.ctx) return;
    this.ctx.close();
    this.ctx = null;
    this.isPlaying = false;
  }

  toggle(): boolean {
    if (this.isPlaying) this.stop();
    else this.start();
    return this.isPlaying;
  }

  get playing() {
    return this.isPlaying;
  }
}
