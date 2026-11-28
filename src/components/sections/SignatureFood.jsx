import seafoodImage from '../../assets/images/dishes/seafood-bowl.jpg'
import bbqImage from '../../assets/images/catering/bbq-event.jpg'

function SignatureFood() {
  return (
    <section className="food-section section-pad" id="our-food" aria-labelledby="food-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">A few things from our kitchen</p>
          <h2 id="food-title">Come hungry.<br /><em>Leave happy.</em></h2>
        </div>
        <p className="section-aside">A taste of what we do, from the grill to the table.</p>
      </div>
      <div className="food-gallery">
        <figure className="food-image food-image-seafood">
          <img src={seafoodImage} alt="A bowl of seafood with rice and herbs" loading="lazy" width="1100" height="733" />
          <figcaption><span>From the kitchen</span><strong>Food for the moment</strong></figcaption>
        </figure>
        <figure className="food-image food-image-grill">
          <img src={bbqImage} alt="A generous spread of grilled meats and vegetables" loading="lazy" width="1800" height="1200" />
          <figcaption><span>Fire, smoke, flavour</span><strong>Off the grill</strong></figcaption>
        </figure>
      </div>
      <div className="category-row" aria-label="Food categories">
        <p className="eyebrow">On the menu</p>
        <ul>
          <li>Grilled fish</li>
          <li>Fried fish</li>
          <li>Kikalayi</li>
          <li>BBQ &amp; roast meats</li>
          <li>Local dishes</li>
          <li>Drinks</li>
        </ul>
        <p className="category-note">Food categories shown for this concept; ask the restaurant about the current menu.</p>
      </div>
    </section>
  )
}

export default SignatureFood