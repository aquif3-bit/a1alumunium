import { useEffect, useState } from 'react'

export function CurtainPreloader({ onComplete }) {
  const [phase, setPhase] = useState('hold') // 'hold' | 'splitting' | 'done'

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('splitting'), 650)
    const t2 = setTimeout(() => {
      setPhase('done')
      onComplete?.()
    }, 1850)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [onComplete])

  const skip = () => {
    setPhase('done')
    onComplete?.()
  }

  if (phase === 'done') return null

  const splitting = phase === 'splitting'

  return (
    <div
      className="fixed inset-0 z-[100] pointer-events-auto select-none overflow-hidden"
      aria-hidden={splitting}
    >
      {/* Top Split Curtain */}
      <div
        className="absolute left-0 right-0 top-0 h-1/2 bg-[#030303] transition-transform duration-[1150ms]"
        style={{
          transform: splitting ? 'translateY(-102%)' : 'translateY(0%)',
          transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.18, 1)',
        }}
      >
        <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" />
      </div>

      {/* Bottom Split Curtain */}
      <div
        className="absolute left-0 right-0 bottom-0 h-1/2 bg-[#030303] transition-transform duration-[1150ms]"
        style={{
          transform: splitting ? 'translateY(102%)' : 'translateY(0%)',
          transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.18, 1)',
        }}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-white/10" />
      </div>

      {/* Centered Emblem */}
      <div
        className={`relative z-10 flex h-full flex-col items-center justify-center gap-5 transition-all duration-500 ${
          splitting ? 'scale-110 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-white p-3 shadow-[0_0_60px_rgba(255,255,255,0.12)]">
          <img
            src="/assets/brand/a1-almino-logo.png"
            alt="A-1 Almino Emblem"
            className="h-full w-full object-contain"
          />
        </div>
        <div className="text-center">
          <p className="font-anton text-xl tracking-[0.14em] text-[#ededed]">
            A-ONE ALUMINIUM
          </p>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.26em] text-[#8a8a8a]">
            Bariatu, Ranchi · ISO 9001:2015
          </p>
        </div>
        <button
          type="button"
          onClick={skip}
          className="mt-4 rounded-full border border-white/20 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#8a8a8a] transition hover:border-white/50 hover:text-white"
        >
          Skip Intro
        </button>
      </div>
    </div>
  )
}
