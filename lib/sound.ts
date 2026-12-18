// Each track shares a single start time and sample count. Switching tracks only changes gain.
export const patterns = [
  [1, 0, 1, 0, 2, 0, 1, 1, 0, 1, 1, 0, 2, 0, 1, 0],
  [49, 0, 0, 0, 73.42, 0, 0, 49, 58.27, 0, 0, 0, 65.41, 0, 73.42, 0],
  [0, 196, 0, 0, 0, 0, 233.08, 0, 0, 174.61, 0, 0, 0, 196, 0, 0],
  [392, 0, 0, 466.16, 0, 0, 587.33, 523.25, 0, 0, 392, 0, 0, 349.23, 0, 293.66],
]
export function createLoop() {
  const ctx = new AudioContext()
  const bus = ctx.createGain(),
    filter = ctx.createBiquadFilter(),
    wet = ctx.createGain(),
    dry = ctx.createGain(),
    master = ctx.createGain()
  filter.type = 'lowpass'
  filter.frequency.value = 1600
  bus.connect(filter).connect(wet).connect(master)
  bus.connect(dry).connect(master)
  master.connect(ctx.destination)
  const tau = 2 * Math.PI,
    step = 0.15
  const tracks = patterns.map((pattern, layer) => {
    const src = ctx.createBufferSource(),
      gain = ctx.createGain()
    const b = ctx.createBuffer(1, Math.round(ctx.sampleRate * step * 16), ctx.sampleRate)
    const a = b.getChannelData(0)
    pattern.forEach((freq, index) => {
      if (!freq) return
      const start = Math.round(index * ctx.sampleRate * step)
      const length = [0.14, 0.29, 0.48, 0.2][layer]
      for (let i = 0; i < ctx.sampleRate * length; i++) {
        const t = i / ctx.sampleRate,
          p = tau * freq * t
        const env = Math.min(t * 300, 1) * (1 - t / length) ** 2
        const sample =
          layer === 0
            ? freq === 2
              ? Math.sin(i * i * 1.37) * 0.65
              : Math.sin(tau * (49 * t + 2.7 * (1 - Math.exp(-40 * t)))) * (index % 4 === 0 ? 1 : 0.45)
            : layer === 1
              ? 0.56 * Math.sin(p)
              : layer === 2
                ? 0.2 * (Math.sin(p) + Math.sin(1.19 * p) + Math.sin(1.5 * p))
                : 0.22 * (Math.sin(p) + 0.35 * Math.sin(2 * p))
        a[(i + start) % a.length] += sample * env
      }
    })
    src.buffer = b
    src.loop = true
    src.connect(gain).connect(bus)
    return { gain, src }
  })
  const start = ctx.currentTime + 0.04
  tracks.forEach((t) => t.src.start(start))
  return {
    set(active: boolean[], processed: boolean, volume: number) {
      master.gain.setTargetAtTime(volume * 0.42, ctx.currentTime, 0.012)
      wet.gain.setTargetAtTime(processed ? 1.35 : 0, ctx.currentTime, 0.02)
      dry.gain.setTargetAtTime(processed ? 0 : 1, ctx.currentTime, 0.02)
      filter.frequency.setTargetAtTime(650, ctx.currentTime, 0.02)
      tracks.forEach(({ gain }, i) => gain.gain.setTargetAtTime(active[i] ? 1 : 0, ctx.currentTime, 0.01))
    },
    play() {
      void ctx.resume()
    },
    stop() {
      tracks.forEach((t) => t.src.stop())
      void ctx.close()
    },
  }
}
