import { useEffect, useState } from 'react'

const AUDIENCES = ['Architects', 'Homeowners', 'Developers', 'Design Studios']

export function EditorialStatement() {
  const [index, setIndex] = useState(0)
  const [wiping, setWiping] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setWiping(true)
      const swapTimer = setTimeout(() => {
        setIndex((i) => (i + 1) % AUDIENCES.length)
      }, 280)
      const endTimer = setTimeout(() => {
        setWiping(false)
      }, 650)
      return () => {
        clearTimeout(swapTimer)
        clearTimeout(endTimer)
      }
    }, 2900)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="bg-white text-black py-24 sm:py-32 px-6 border-b border-black/20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#968d88] mb-8">
          Engineered Fenestration Studio
        </p>
        <h2 className="font-display text-3xl sm:text-5xl lg:text-[64px] font-normal tracking-tight leading-[1.12] max-w-5xl">
          We partner with{' '}
          <span className="relative inline-block px-2 py-0.5 bg-[#f5f5f5] border border-black/15">
            <span className="relative z-10 font-medium">{AUDIENCES[index]}</span>
            <span
              aria-hidden="true"
              className={`absolute inset-0 z-20 bg-[#e44620] pointer-events-none ${
                wiping ? 'wipe-bar-active' : 'scale-x-0'
              }`}
            />
          </span>{' '}
          to replace noisy, heat-leaking openings with{' '}
          <strong className="font-medium inline-block border-2 border-[#e44620] rounded-[999px] px-5 py-0.5 mx-1">
            precision
          </strong>{' '}
          aluminium &amp; uPVC window systems.
        </h2>
      </div>
    </section>
  )
}
