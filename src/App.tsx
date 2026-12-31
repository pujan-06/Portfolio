import { useEffect, useRef, useState } from 'react'

function ConstructionPage() {
  const [hasEntered, setHasEntered] = useState(false)
  const visualRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setHasEntered(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const visual = visualRef.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const precisePointer = window.matchMedia('(hover: hover) and (pointer: fine)')

    if (!visual || reducedMotion.matches || !precisePointer.matches) return

    let frame = 0
    let nextX = 0
    let nextY = 0

    const handlePointerMove = (event: PointerEvent) => {
      nextX = ((event.clientX / window.innerWidth) - 0.5) * 18
      nextY = ((event.clientY / window.innerHeight) - 0.5) * 18

      if (frame) return
      frame = window.requestAnimationFrame(() => {
        visual.style.setProperty('--pointer-x', `${nextX}px`)
        visual.style.setProperty('--pointer-y', `${nextY}px`)
        frame = 0
      })
    }

    const resetPosition = () => {
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
      visual.style.setProperty('--pointer-x', '0px')
      visual.style.setProperty('--pointer-y', '0px')
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('blur', resetPosition)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('blur', resetPosition)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className={`construction-page${hasEntered ? ' is-entered' : ''}`} id="top">
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Pujan, back to top">
          <span>P</span><i aria-hidden="true">.</i>
        </a>
        <p className="topbar-label">
          <span className="topbar-overline">PORTFOLIO</span>
          <span className="topbar-divider" aria-hidden="true" />
          <span>IN DEVELOPMENT</span>
        </p>
        <p className="topbar-edition">PUJAN <span>—</span> PORTFOLIO</p>
      </header>

      <main className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="kicker-index">01</span>
            <span>A new digital chapter</span>
          </p>

          <h1 className="headline" id="hero-title" aria-label="Crafting something extraordinary.">
            <span className="headline-line"><span>Crafting</span></span>
            <span className="headline-line"><span>Something</span></span>
            <span className="headline-line headline-accent"><span>Extraordinary<span className="headline-period">.</span></span></span>
          </h1>

          <div className="hero-details">
            <p className="hero-message">
              Something exceptional is taking shape. A new digital experience is on its way.
            </p>

            <div className="build-status" role="status" aria-live="polite">
              <span className="status-light" aria-hidden="true" />
              <span>CURRENTLY BUILDING</span>
            </div>

            <div className="progress-row">
              <span className="progress-label">A work in progress</span>
              <span className="progress-track" aria-hidden="true"><span /></span>
              <span className="progress-index">ONGOING</span>
            </div>
          </div>
        </div>

        <div className="motion-art" ref={visualRef} aria-hidden="true">
          <svg className="orbit-art" viewBox="0 0 500 500" fill="none">
            <circle className="orbit-ring orbit-ring-outer" cx="250" cy="250" r="206" />
            <circle className="orbit-ring orbit-ring-middle" cx="250" cy="250" r="159" />
            <circle className="orbit-ring orbit-ring-inner" cx="250" cy="250" r="103" />
            <circle className="orbit-dashes" cx="250" cy="250" r="181" />
            <path className="orbit-axis" d="M250 28v444M28 250h444" />
            <path className="orbit-cross" d="m93 93 314 314m0-314L93 407" />
            <g className="orbit-rotator">
              <circle cx="250" cy="69" r="7" fill="var(--accent)" />
              <path d="M250 69v42" stroke="var(--accent)" strokeWidth="1.5" />
            </g>
            <g className="orbit-rotator orbit-rotator-reverse">
              <rect x="386" y="245" width="10" height="10" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
            </g>
            <circle className="orbit-center" cx="250" cy="250" r="38" />
            <text className="orbit-monogram" x="250" y="263" textAnchor="middle">P</text>
            <circle className="orbit-center-dot" cx="250" cy="250" r="3" />
          </svg>
          <span className="art-index art-index-top">FIG. 001</span>
          <span className="art-index art-index-bottom">IN MOTION</span>
          <span className="art-crosshair" />
        </div>
      </main>

      <footer className="footer">
        <p className="footer-signoff">DESIGNED WITH INTENTION. BUILT WITH PURPOSE.</p>
        <p className="footer-owner">PUJAN <span>/</span> PORTFOLIO</p>
        <p className="footer-year">© {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}

export default ConstructionPage
