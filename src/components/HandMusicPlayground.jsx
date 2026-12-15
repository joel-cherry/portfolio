import { useCallback, useEffect, useRef, useState } from 'react'
import { TbCamera, TbCameraOff } from 'react-icons/tb'
import { createChordSynth } from '../lib/chordSynth'

// Version must match the @mediapipe/tasks-vision version in package.json.
const MP_VERSION = '0.10.14'
const WASM_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MP_VERSION}/wasm`
const MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task'

// Chord wheel (MIDI voicings: bass + triad).
const CHORDS = [
  { name: 'C', notes: [48, 60, 64, 67] },
  { name: 'G', notes: [43, 59, 62, 67] },
  { name: 'Am', notes: [45, 60, 64, 69] },
  { name: 'F', notes: [41, 60, 65, 69] },
  { name: 'Dm', notes: [50, 62, 65, 69] },
  { name: 'Em', notes: [52, 59, 64, 67] },
  { name: 'D', notes: [50, 62, 66, 69] },
  { name: 'E', notes: [52, 59, 64, 68] },
]
const COLORS = ['#D94F45', '#8FD3E8', '#F2D77E', '#F4A9A0']

// SVG geometry (viewBox 400×300, matches the 4:3 camera frame).
const W = 400
const H = 300
const CX = 200
const CY = 150
const R = 128
const R_IN = 38
const STEP = (Math.PI * 2) / CHORDS.length
const START = -Math.PI / 2 - STEP / 2 // first slice centered at the top

const pt = (r, a) => [CX + r * Math.cos(a), CY + r * Math.sin(a)]

function slicePath(i) {
  const a0 = START + i * STEP
  const a1 = a0 + STEP
  const [x0, y0] = pt(R, a0)
  const [x1, y1] = pt(R, a1)
  const [x2, y2] = pt(R_IN, a1)
  const [x3, y3] = pt(R_IN, a0)
  return `M${x3},${y3} L${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1} L${x2},${y2} A${R_IN},${R_IN} 0 0 0 ${x3},${y3} Z`
}

export default function HandMusicPlayground() {
  const [mode, setMode] = useState('idle') // idle | loading | camera
  const [error, setError] = useState('')
  const [active, setActive] = useState(null)

  const videoRef = useRef(null)
  const svgRef = useRef(null)
  const cursorRef = useRef(null)
  const synthRef = useRef(null)
  const landmarkerRef = useRef(null)
  const streamRef = useRef(null)
  const rafRef = useRef(0)
  const lastTimeRef = useRef(-1)
  const activeRef = useRef(null)
  const pointerDown = useRef(false)

  const ensureSynth = () => {
    if (!synthRef.current) synthRef.current = createChordSynth()
    synthRef.current.resume()
    return synthRef.current
  }

  /** Feed a point in viewBox units (or null) → choose & play a chord. */
  const handlePoint = useCallback((p) => {
    const cursor = cursorRef.current
    let idx = null
    if (p) {
      const dx = p.x - CX
      const dy = p.y - CY
      const dist = Math.hypot(dx, dy)
      if (cursor) {
        cursor.setAttribute('cx', p.x)
        cursor.setAttribute('cy', p.y)
        cursor.style.opacity = 1
      }
      if (dist >= R_IN && dist <= R + 24) {
        let a = Math.atan2(dy, dx) - START
        a = ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)
        idx = Math.floor(a / STEP) % CHORDS.length
        synthRef.current?.setBrightness((dist - R_IN) / (R - R_IN))
      }
    } else if (cursor) {
      cursor.style.opacity = 0
    }
    if (idx !== activeRef.current) {
      activeRef.current = idx
      setActive(idx)
      synthRef.current?.play(idx, idx === null ? null : CHORDS[idx].notes)
    }
  }, [])

  // ---------- pointer (mouse / touch) fallback ----------
  const toViewBox = (e) => {
    const rect = svgRef.current.getBoundingClientRect()
    return { x: ((e.clientX - rect.left) / rect.width) * W, y: ((e.clientY - rect.top) / rect.height) * H }
  }
  const onPointerDown = (e) => {
    if (mode === 'camera') return
    ensureSynth()
    pointerDown.current = true
    e.currentTarget.setPointerCapture?.(e.pointerId)
    handlePoint(toViewBox(e))
  }
  const onPointerMove = (e) => {
    if (mode !== 'camera' && pointerDown.current) handlePoint(toViewBox(e))
  }
  const onPointerUp = () => {
    if (mode === 'camera') return
    pointerDown.current = false
    handlePoint(null)
  }

  // ---------- camera + MediaPipe ----------
  const stopCamera = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    landmarkerRef.current?.close?.()
    landmarkerRef.current = null
    if (videoRef.current) videoRef.current.srcObject = null
    handlePoint(null)
    setMode('idle')
  }, [handlePoint])

  const loop = useCallback(() => {
    const video = videoRef.current
    const lm = landmarkerRef.current
    if (video && lm && video.readyState >= 2 && video.currentTime !== lastTimeRef.current) {
      lastTimeRef.current = video.currentTime
      const res = lm.detectForVideo(video, performance.now())
      const tip = res.landmarks?.[0]?.[8] // index fingertip
      if (tip) {
        // Map from video pixels → displayed (object-cover, mirrored) → viewBox.
        const vw = video.videoWidth || 640
        const vh = video.videoHeight || 480
        const s = Math.max(W / vw, H / vh)
        const offX = (W - vw * s) / 2
        const offY = (H - vh * s) / 2
        const x = W - (tip.x * vw * s + offX)
        const y = tip.y * vh * s + offY
        handlePoint({ x, y })
      } else {
        handlePoint(null)
      }
    }
    rafRef.current = requestAnimationFrame(loop)
  }, [handlePoint])

  const startCamera = async () => {
    setError('')
    setMode('loading')
    ensureSynth()
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('Camera not supported in this browser.')
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: 'user' },
        audio: false,
      })
      streamRef.current = stream
      const video = videoRef.current
      video.srcObject = stream
      await video.play()

      const { FilesetResolver, HandLandmarker } = await import('@mediapipe/tasks-vision')
      const fileset = await FilesetResolver.forVisionTasks(WASM_URL)
      const opts = (delegate) => ({
        baseOptions: { modelAssetPath: MODEL_URL, delegate },
        runningMode: 'VIDEO',
        numHands: 1,
      })
      try {
        landmarkerRef.current = await HandLandmarker.createFromOptions(fileset, opts('GPU'))
      } catch {
        landmarkerRef.current = await HandLandmarker.createFromOptions(fileset, opts('CPU'))
      }
      if (!streamRef.current) {
        // stopped / unmounted while loading
        landmarkerRef.current?.close?.()
        landmarkerRef.current = null
        return
      }
      setMode('camera')
      rafRef.current = requestAnimationFrame(loop)
    } catch (err) {
      console.error(err)
      setError(
        err?.name === 'NotAllowedError'
          ? 'Camera permission denied. You can still click & drag on the wheel.'
          : `Couldn't start hand tracking (${err?.message || 'unknown error'}). Click & drag the wheel instead.`,
      )
      stopCamera()
    }
  }

  // Cleanup on unmount.
  useEffect(
    () => () => {
      stopCamera()
      synthRef.current?.close()
      synthRef.current = null
    },
    [stopCamera],
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-3 border-ink bg-cream dots-bg lg:mx-auto lg:w-[min(100%,calc(34vh*4/3))]">
        <video
          ref={videoRef}
          muted
          playsInline
          className={`absolute inset-0 h-full w-full -scale-x-100 object-cover grayscale transition-opacity ${
            mode === 'camera' ? 'opacity-40' : 'opacity-0'
          }`}
        />
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="absolute inset-0 h-full w-full touch-none select-none"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onPointerLeave={() => pointerDown.current && onPointerUp()}
          role="img"
          aria-label={`Chord wheel. ${active !== null ? `Playing ${CHORDS[active].name}.` : 'Silent.'}`}
        >
          <circle cx={CX + 5} cy={CY + 5} r={R} fill="#111" />
          {CHORDS.map((c, i) => {
            const mid = START + (i + 0.5) * STEP
            const isOn = active === i
            const push = isOn ? 7 : 0
            const [lx, ly] = pt((R + R_IN) / 2, mid)
            return (
              <g
                key={c.name}
                style={{
                  transform: `translate(${Math.cos(mid) * push}px, ${Math.sin(mid) * push}px)`,
                  transition: 'transform 120ms ease-out',
                }}
              >
                <path
                  d={slicePath(i)}
                  fill={isOn ? '#FBF8F1' : COLORS[i % COLORS.length]}
                  stroke="#111"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <text
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontFamily="'Space Grotesk', sans-serif"
                  fontWeight="700"
                  fontSize={isOn ? 26 : 21}
                  fill="#111"
                  style={{ pointerEvents: 'none' }}
                >
                  {c.name}
                </text>
              </g>
            )
          })}
          <circle cx={CX} cy={CY} r={R_IN - 4} fill="#111" />
          <text
            x={CX}
            y={CY}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily="'Space Grotesk', sans-serif"
            fontWeight="700"
            fontSize="20"
            fill="#F2D77E"
            style={{ pointerEvents: 'none' }}
          >
            {active !== null ? CHORDS[active].name : '♪'}
          </text>
          <circle ref={cursorRef} r="10" fill="#D94F45" stroke="#111" strokeWidth="3" style={{ opacity: 0, pointerEvents: 'none' }} />
        </svg>

        {mode === 'loading' && (
          <div className="absolute inset-0 grid place-items-center bg-cream/80">
            <p className="brutal animate-pulse bg-retro-mustard px-4 py-2 font-display text-sm">LOADING HAND TRACKER…</p>
          </div>
        )}
      </div>

      <div className="flex flex-col items-start gap-3 lg:flex-row lg:items-center">
        {mode === 'camera' ? (
          <button type="button" className="btn shrink-0 bg-paper" onClick={stopCamera}>
            <TbCameraOff size={18} aria-hidden="true" /> Stop camera
          </button>
        ) : (
          <button type="button" className="btn shrink-0 bg-retro-sky" onClick={startCamera} disabled={mode === 'loading'}>
            <TbCamera size={18} aria-hidden="true" /> Start camera
          </button>
        )}
        <p className="text-sm font-medium leading-snug">
          {mode === 'camera'
            ? 'Point your index finger at a slice. Further out = brighter.'
            : 'No camera? Click & drag on the wheel. Video never leaves your device.'}
        </p>
      </div>
      {error && <p className="border-3 border-ink bg-paper px-3 py-2 text-sm font-semibold">{error}</p>}
    </div>
  )
}
