import { useRef, useState, useEffect, useCallback } from 'react'
import { Play, Pause } from 'lucide-react'

// Bar heights for each testimonial — two distinct waveform signatures
const WAVEFORM_1 = [
  0.30, 0.55, 0.75, 0.45, 0.85, 0.60, 0.40, 0.90, 0.65, 0.50,
  0.80, 0.35, 0.70, 0.55, 0.90, 0.45, 0.75, 0.60, 0.40, 0.85,
  0.70, 0.50, 0.30, 0.80, 0.65, 0.90, 0.45, 0.70, 0.55, 0.85,
  0.40, 0.75, 0.60, 0.50, 0.35, 0.80, 0.65, 0.45, 0.90, 0.55,
  0.70, 0.40, 0.60, 0.80, 0.50,
]
const WAVEFORM_2 = [
  0.60, 0.40, 0.85, 0.55, 0.70, 0.90, 0.45, 0.65, 0.80, 0.35,
  0.75, 0.50, 0.90, 0.60, 0.40, 0.80, 0.55, 0.70, 0.45, 0.85,
  0.30, 0.65, 0.80, 0.50, 0.75, 0.40, 0.90, 0.60, 0.55, 0.35,
  0.80, 0.70, 0.45, 0.60, 0.85, 0.50, 0.75, 0.40, 0.65, 0.90,
  0.55, 0.70, 0.35, 0.80, 0.60,
]

function formatTime(s: number): string {
  if (!isFinite(s) || isNaN(s)) return '0:00'
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${sec.toString().padStart(2, '0')}`
}

interface Props {
  src: string
  name: string
  role: string
  date: string
  initials: string
  waveform?: number[]
}

function AudioPlayer({ src, name, role, date, initials, waveform = WAVEFORM_1 }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)          // 0–1
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [hoveredBar, setHoveredBar] = useState<number | null>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onMeta = () => { setDuration(audio.duration); setLoaded(true) }
    const onTime = () => {
      setCurrentTime(audio.currentTime)
      setProgress(audio.currentTime / audio.duration)
    }
    const onEnd = () => { setPlaying(false); setProgress(0); setCurrentTime(0) }

    audio.addEventListener('loadedmetadata', onMeta)
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('ended', onEnd)
    return () => {
      audio.removeEventListener('loadedmetadata', onMeta)
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('ended', onEnd)
    }
  }, [])

  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.play()
      setPlaying(true)
    }
  }, [playing])

  const seek = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current
    if (!audio || !loaded) return
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    audio.currentTime = ratio * audio.duration
    setProgress(ratio)
  }, [loaded])

  const handleBarSeek = useCallback((i: number) => {
    const audio = audioRef.current
    if (!audio || !loaded) return
    const ratio = i / waveform.length
    audio.currentTime = ratio * audio.duration
    setProgress(ratio)
  }, [loaded, waveform.length])

  return (
    <div className="group relative rounded-3xl border border-white/10 bg-[#141414] p-6 sm:p-7 hover:border-[#4ADE80]/25 transition-all duration-300">
      {/* Subtle glow on hover */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(74,222,128,0.06) 0%, transparent 70%)' }} />

      {/* Header — avatar + identity */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-shrink-0">
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold text-black"
            style={{ background: 'linear-gradient(135deg, #4ADE80, #22c55e)' }}
          >
            {initials}
          </div>
          {/* Verified dot */}
          <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#4ADE80] border-2 border-[#141414] flex items-center justify-center">
            <svg className="w-2 h-2 text-black" fill="currentColor" viewBox="0 0 12 12">
              <path d="M10 3L5 8.5 2 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-white font-semibold text-sm leading-tight">{name}</p>
          <p className="text-gray-500 text-xs mt-0.5">{role}</p>
        </div>

        <div className="flex-shrink-0 text-right">
          <span className="text-[10px] text-gray-600 font-mono uppercase tracking-wider">{date}</span>
        </div>
      </div>

      {/* Waveform + play button row */}
      <div className="flex items-center gap-4">
        {/* Play / Pause button */}
        <button
          onClick={toggle}
          className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 active:scale-95"
          style={{
            background: playing
              ? 'rgba(74,222,128,0.15)'
              : '#4ADE80',
            border: playing ? '1px solid rgba(74,222,128,0.4)' : 'none',
          }}
          aria-label={playing ? 'Pausar' : 'Reproduzir'}
        >
          {playing
            ? <Pause className="w-4 h-4" style={{ color: '#4ADE80' }} />
            : <Play className="w-4 h-4 text-black ml-0.5" />
          }
        </button>

        {/* Waveform bars */}
        <div
          className="flex-1 flex items-center gap-[2px] cursor-pointer"
          style={{ height: '36px' }}
          onClick={seek}
        >
          {waveform.map((h, i) => {
            const barProgress = i / waveform.length
            const isPlayed = barProgress < progress
            const isCurrent = Math.abs(barProgress - progress) < 1 / waveform.length
            const isHovered = hoveredBar !== null && i <= hoveredBar

            let color: string
            if (isPlayed || isCurrent) {
              color = '#4ADE80'
            } else if (isHovered) {
              color = 'rgba(74,222,128,0.4)'
            } else {
              color = 'rgba(255,255,255,0.12)'
            }

            return (
              <div
                key={i}
                className="flex-1 rounded-full transition-all duration-75"
                style={{
                  height: `${Math.round(h * 100)}%`,
                  backgroundColor: color,
                  minWidth: '2px',
                  transform: isCurrent && playing ? 'scaleY(1.2)' : 'scaleY(1)',
                  transformOrigin: 'center',
                }}
                onMouseEnter={() => setHoveredBar(i)}
                onMouseLeave={() => setHoveredBar(null)}
                onClick={(e) => { e.stopPropagation(); handleBarSeek(i) }}
              />
            )
          })}
        </div>

        {/* Time display */}
        <div className="flex-shrink-0 font-mono text-xs text-gray-500 w-10 text-right tabular-nums">
          {playing || progress > 0 ? formatTime(currentTime) : formatTime(duration)}
        </div>
      </div>

      {/* Thin progress bar below waveform */}
      <div className="mt-4 h-px bg-white/5 rounded-full overflow-hidden cursor-pointer" onClick={seek}>
        <div
          className="h-full rounded-full transition-none"
          style={{ width: `${progress * 100}%`, backgroundColor: '#4ADE80' }}
        />
      </div>

      <audio ref={audioRef} src={src} preload="metadata" />
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28 md:py-32 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <div className="mb-10 md:mb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-[#4ADE80] text-xs font-semibold uppercase tracking-widest mb-3">
              Depoimentos
            </p>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08] text-white"
              style={{ letterSpacing: '-0.025em' }}
            >
              O que nossos clientes dizem
            </h2>
          </div>
          <p className="text-gray-500 text-sm max-w-xs sm:text-right leading-relaxed">
            Áudios reais de clientes após a instalação do Wallbox.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
          <AudioPlayer
            src="/audio/feedback-1.ogg"
            name="Cliente GynTech"
            role="Instalação Residencial · Goiânia, GO"
            date="Abr 2026"
            initials="CG"
            waveform={WAVEFORM_1}
          />
          <AudioPlayer
            src="/audio/feedback-2.mp3"
            name="Cliente GynTech"
            role="Instalação Residencial · Goiânia, GO"
            date="Mar 2026"
            initials="CG"
            waveform={WAVEFORM_2}
          />
        </div>

      </div>
    </section>
  )
}
