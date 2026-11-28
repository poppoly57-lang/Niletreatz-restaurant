import localFoodImage from '../../assets/images/dishes/grain-vegetable-plate.jpg'
import platedFoodImage from '../../assets/images/dishes/fish-grain-plate.jpg'

function FoodIntroduction() {
  return (
    <section className="food-intro section-pad" id="food-intro" aria-labelledby="intro-title">
      <div className="intro-topline">
        <span className="eyebrow">NileTreatz, Kampala</span>
      </div>
      <div className="intro-layout">
        <div className="intro-heading">
          <h2 id="intro-title">Made for those<br />who love <em>good food.</em></h2>
        </div>
        <div className="intro-copy">
          <p>From the warmth of local dishes to the smoky pull of the grill, there is always something worth gathering around.</p>
          <a className="text-link" href="#our-food">A little more about the food <span aria-hidden="true">↘</span></a>
        </div>
      </div>
      <div className="intro-images">
        <figure className="intro-image intro-image-wide">
          <img src={localFoodImage} alt="A colorful plate of grains, vegetables and fresh greens" loading="lazy" width="1050" height="700" />
          <figcaption>Colour, comfort, and a little something extra.</figcaption>
        </figure>
        <figure className="intro-image intro-image-tall">
          <img src={platedFoodImage} alt="A freshly plated fish dish with grains and greens" loading="lazy" width="1100" height="733" />
          <figcaption>Good things, made to be shared.</figcaption>
        </figure>
        <p className="intro-side-note">Gather round.<br />Stay a little.</p>
      </div>
    </section>
  )
}

export default FoodIntroduction