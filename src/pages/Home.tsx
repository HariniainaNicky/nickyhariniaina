export default function Home() {
  return (
    <main className="home">
      <section
        className="home-hero"
        aria-labelledby="home-title"
        onPointerMove={(event) => {
          if (event.pointerType !== 'mouse') return
          const bounds = event.currentTarget.getBoundingClientRect()
          const x = event.clientX - bounds.left
          const y = event.clientY - bounds.top
          const dx = (x / bounds.width - 0.5) * 12
          const dy = (y / bounds.height - 0.5) * 12
          const tilt = (x / bounds.width - 0.5) * 2
          event.currentTarget.dataset.pointer = 'mouse'
          event.currentTarget.style.setProperty('--cursor-x', `${x}px`)
          event.currentTarget.style.setProperty('--cursor-y', `${y}px`)
          event.currentTarget.style.setProperty('--shift-x', `${dx}px`)
          event.currentTarget.style.setProperty('--shift-y', `${dy}px`)
          event.currentTarget.style.setProperty('--tilt', `${tilt}deg`)
        }}
        onPointerLeave={(event) => {
          delete event.currentTarget.dataset.pointer
          event.currentTarget.style.setProperty('--shift-x', '0px')
          event.currentTarget.style.setProperty('--shift-y', '0px')
          event.currentTarget.style.setProperty('--tilt', '0deg')
        }}
      >
        <div className="home-hero__copy">
          <h1 id="home-title">
            <span>Nicky</span>
            <span>Hariniaina<span className="home-period">.</span></span>
          </h1>
          <p className="home-hero__lead">
            Étudiant en informatique
            <br />
            et apprenant en philosophie.
          </p>
          <p className="home-location">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M16 8.3c0 4.2-6 9.2-6 9.2S4 12.5 4 8.3a6 6 0 1 1 12 0Z" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            Basé à Antananarivo.
          </p>
        </div>

        <div className="home-visual" aria-hidden="true">
          <svg className="home-visual__drawing" viewBox="0 0 560 560" fill="none">
            <circle cx="280" cy="280" r="214" className="drawing-ring drawing-ring--outer" />
            <circle cx="280" cy="280" r="164" className="drawing-ring drawing-ring--inner" />
            <path d="M75 344C153 344 165 168 252 168C339 168 341 390 434 390C464 390 479 367 492 341" className="drawing-curve" />
            <path d="M90 280H470M280 90V470" className="drawing-axis" />
            <circle cx="252" cy="168" r="9" className="drawing-node" />
            <circle cx="434" cy="390" r="9" className="drawing-node drawing-node--alt" />
            <path d="M280 50V72M280 488V510M50 280H72M488 280H510" className="drawing-tick" />
            <path d="M112 115L126 129M434 431L448 445M445 112L431 126M129 434L115 448" className="drawing-tick" />
          </svg>
          <span className="home-visual__spark home-visual__spark--one" />
          <span className="home-visual__spark home-visual__spark--two" />
        </div>
        <div className="home-cursor" aria-hidden="true">
          <span />
        </div>
      </section>
    </main>
  )
}
