// Tiny Web Audio chord synth: one chord at a time, smooth crossfades.

const midiToFreq = (m) => 440 * 2 ** ((m - 69) / 12)

export function createChordSynth() {
  const Ctx = window.AudioContext || window.webkitAudioContext
  const ctx = new Ctx()

  const master = ctx.createGain()
  master.gain.value = 0.55

  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 1600
  filter.Q.value = 0.8

  // A little slap-back delay for space.
  const delay = ctx.createDelay(1)
  delay.delayTime.value = 0.24
  const feedback = ctx.createGain()
  feedback.gain.value = 0.28
  const wet = ctx.createGain()
  wet.gain.value = 0.22

  filter.connect(master)
  filter.connect(delay)
  delay.connect(feedback)
  feedback.connect(delay)
  delay.connect(wet)
  wet.connect(master)
  master.connect(ctx.destination)

  let voice = null
  let currentId = null

  const release = (v) => {
    const t = ctx.currentTime
    v.gain.gain.cancelScheduledValues(t)
    v.gain.gain.setValueAtTime(Math.max(v.gain.gain.value, 0.0001), t)
    v.gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35)
    v.oscs.forEach((o) => o.stop(t + 0.4))
  }

  return {
    resume: () => ctx.state === 'suspended' && ctx.resume(),

    /** Play chord `id` with MIDI `notes`; pass id=null to go silent. */
    play(id, notes) {
      if (id === currentId) return
      currentId = id
      if (voice) release(voice)
      voice = null
      if (id === null || !notes) return

      const t = ctx.currentTime
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.16, t + 0.05)
      g.connect(filter)

      const oscs = []
      notes.forEach((n) => {
        ;[
          ['triangle', 0.22, -4],
          ['sawtooth', 0.045, 6],
        ].forEach(([type, level, detune]) => {
          const o = ctx.createOscillator()
          o.type = type
          o.frequency.value = midiToFreq(n)
          o.detune.value = detune
          const og = ctx.createGain()
          og.gain.value = level
          o.connect(og)
          og.connect(g)
          o.start(t)
          oscs.push(o)
        })
      })
      voice = { gain: g, oscs }
    },

    /** 0..1 → filter brightness (farther from the wheel's center = brighter). */
    setBrightness(v) {
      const f = 500 + Math.min(Math.max(v, 0), 1) * 3200
      filter.frequency.setTargetAtTime(f, ctx.currentTime, 0.06)
    },

    close() {
      this.play(null)
      setTimeout(() => ctx.close(), 500)
    },
  }
}
