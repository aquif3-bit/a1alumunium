import { useEffect, useRef, useState } from 'react'

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-#'

export function IntersectionDot({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-[7px] w-[7px] shrink-0 bg-[#e44620] ${className}`}
    />
  )
}

export function ScrambleText({ text, triggerKey, className = '' }) {
  const [display, setDisplay] = useState(text)
  const ref = useRef(null)
  const hasPlayed = useRef(false)

  const runScramble = (target) => {
    let frame = 0
    const totalFrames = Math.max(14, target.length)
    const id = setInterval(() => {
      frame += 1
      const progress = frame / totalFrames
      const resolvedCount = Math.floor(progress * target.length)
      const next = target
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' '
          if (idx < resolvedCount) return ch
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
        })
        .join('')
      setDisplay(next)
      if (frame >= totalFrames) {
        clearInterval(id)
        setDisplay(target)
      }
    }, 24)
    return () => clearInterval(id)
  }

  useEffect(() => {
    if (triggerKey !== undefined) {
      return runScramble(text)
    }
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayed.current) {
          hasPlayed.current = true
          runScramble(text)
        }
      },
      { threshold: 0.2 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [text, triggerKey])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}

export function AnimateCharsButton({
  label,
  variant = 'dark',
  icon = 'arrow',
  onClick,
  href,
  className = '',
}) {
  const chars = label.split('')
  const isDark = variant === 'dark'
  const isAccent = variant === 'accent'

  const baseBg = isAccent
    ? 'bg-[#e44620] text-white'
    : isDark
      ? 'bg-black text-white'
      : 'bg-white text-black border border-black/20'

  const content = (
    <>
      <span className="flex items-center px-6 py-3.5 text-[15px] font-medium tracking-tight">
        <span className="relative inline-flex overflow-hidden leading-none">
          {chars.map((char, idx) => (
            <span key={idx} className="relative inline-block">
              <span
                className="btn-animate-chars__char"
                style={{ transitionDelay: `${idx * 0.01}s` }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
              <span
                aria-hidden="true"
                className="btn-animate-chars__char-clone"
                style={{ transitionDelay: `${idx * 0.01}s` }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            </span>
          ))}
        </span>
      </span>
      <span
        className={`flex w-[48px] items-center justify-center ${
          isAccent ? 'bg-black text-white' : 'bg-[#e44620] text-white'
        }`}
      >
        {icon === 'nesw' ? (
          <span className="btn-icon-nesw__square">
            <span className="btn-icon-nesw__dot btn-icon-nesw__dot--h left-0 top-0" />
            <span className="btn-icon-nesw__dot right-0 top-0" />
            <span className="btn-icon-nesw__dot bottom-0 left-0" />
            <span className="btn-icon-nesw__dot btn-icon-nesw__dot--h bottom-0 right-0" />
          </span>
        ) : (
          <svg
            className="btn-icon-arrow h-4 w-4"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M4 12L12 4M12 4H6M12 4V10" />
          </svg>
        )}
      </span>
    </>
  )

  if (href) {
    return (
      <a href={href} className={`btn-animate-chars ${baseBg} ${className}`}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={`btn-animate-chars ${baseBg} ${className}`}>
      {content}
    </button>
  )
}
