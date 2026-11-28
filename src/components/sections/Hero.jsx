import heroImage from '../../assets/images/hero/hero-grilled-fish.jpg'

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <img
        className="hero-image"
        src={heroImage}
        alt="Whole grilled fish served with fresh herbs and vegetables"
        fetchPriority="high"
        width="2200"
        height="1467"
      />
      <div className="hero-shade" />
      <div className="hero-content page-gutter">
        <p className="eyebrow hero-eyebrow">A Kampala table, full of flavour</p>
        <h1 id="hero-title">A taste worth<br />coming back for.</h1>
        <p className="hero-copy">Great food. Real flavour. Good moments.</p>
        <div className="hero-actions">
          <a className="button button-light" href="#our-food">Explore Our Menu <span aria-hidden="true">↓</span></a>
          <a className="button button-quiet" href="#visit-us">Find Us <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <p className="hero-note">Ntinda–Kyambogo Road <span>Kampala, Uganda</span></p>
      <a className="scroll-cue" href="#food-intro" aria-label="Scroll to food introduction"><span />Scroll to explore</a>
    </section>
  )
}

export default Hero