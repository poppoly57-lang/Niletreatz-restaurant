import { mapUrl } from '../../site.js'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <a className="footer-wordmark" href="#home">NileTreatz<span>Restaurant · Kampala</span></a>
        <nav aria-label="Footer navigation">
          <a href="#home">Home</a>
          <a href="#our-food">Our Food</a>
          <a href="#catering">Catering</a>
          <a href="#visit-us">Visit Us</a>
        </nav>
        <a className="footer-location" href={mapUrl} target="_blank" rel="noreferrer">
          Ntinda–Kyambogo Road<br />Kampala, Uganda <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="footer-bottom">
        <p>Independent website concept — created for presentation purposes.</p>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  )
}

export default Footer