import diningImage from '../../assets/images/restaurant/dining-atmosphere.jpg'

function RestaurantExperience() {
  return (
    <section className="experience-section section-pad" aria-labelledby="experience-title">
      <div className="experience-copy">
        <p className="eyebrow">Pull up a chair</p>
        <h2 id="experience-title">Good food is<br />better <em>together.</em></h2>
        <p>Make room for another plate, order something from the grill, and let the conversation find its own pace.</p>
        <a className="text-link" href="#visit-us">Come by NileTreatz <span aria-hidden="true">↘</span></a>
      </div>
      <figure className="experience-image">
        <img src={diningImage} alt="Restaurant dining room, illustrative photograph for this website concept" loading="lazy" width="1400" height="933" />
        <figcaption>Illustrative dining-room photograph</figcaption>
      </figure>
    </section>
  )
}

export default RestaurantExperience