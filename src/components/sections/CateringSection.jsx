import cateringImage from '../../assets/images/catering/outside-catering.jpg'

function CateringSection() {
  return (
    <section className="catering-section" id="catering" aria-labelledby="catering-title">
      <img src={cateringImage} alt="Grilled meats and vegetables ready to share" loading="lazy" width="1800" height="1200" />
      <div className="catering-shade" />
      <div className="catering-content page-gutter">
        <p className="eyebrow">For the moments that bring us together</p>
        <h2 id="catering-title">Bring the flavour<br />to your <em>event.</em></h2>
        <div className="catering-bottom">
          <p>From celebrations and family gatherings to special occasions, let good food be part of the moment.</p>
          <a className="button button-light" href="#visit-us">Enquire About Catering <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  )
}

export default CateringSection