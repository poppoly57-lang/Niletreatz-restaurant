import { mapUrl } from '../../site.js'

function VisitUs() {
  return (
    <section className="visit-section section-pad" id="visit-us" aria-labelledby="visit-title">
      <div className="visit-topline">
        <p className="eyebrow">Find your way to us</p>
        <span className="visit-mark" aria-hidden="true">NT</span>
      </div>
      <div className="visit-layout">
        <h2 id="visit-title">Meet us<br /><em>in Ntinda.</em></h2>
        <div className="visit-details">
          <p className="visit-name">NileTreatz Restaurant</p>
          <address>Ntinda–Kyambogo Road<br />Kampala, Uganda</address>
          <a className="button button-dark" href={mapUrl} target="_blank" rel="noreferrer">Get Directions <span aria-hidden="true">↗</span></a>
          <p className="contact-note">Contact details and opening hours have not been confirmed for this concept.</p>
        </div>
      </div>
    </section>
  )
}

export default VisitUs