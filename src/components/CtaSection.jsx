import { AnimateCharsButton } from './MotionPrimitives'

export function CtaSection({ onBookClick }) {
  return (
    <section className="relative bg-black text-white">
      <div className="bevel-bottom-right relative overflow-hidden bg-[#151515] py-28 sm:py-36 px-6">
        {/* Animated Architectural Sunlight Backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#231916] via-[#151515] to-black opacity-90"
        />
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-20 h-[420px] w-[420px] rounded-full bg-[#e44620]/15 blur-3xl pointer-events-none"
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center space-y-8">
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#e44620]">
            Ready To Upgrade Your Openings
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-normal tracking-tight leading-[1.06]">
            Let’s frame your next architectural project.
          </h2>
          <div className="flex justify-center pt-2">
            <AnimateCharsButton
              label="Schedule Site Measurement"
              variant="accent"
              icon="arrow"
              onClick={onBookClick}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
