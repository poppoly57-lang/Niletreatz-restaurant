import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import Hero from '../components/sections/Hero.jsx'
import FoodIntroduction from '../components/sections/FoodIntroduction.jsx'
import SignatureFood from '../components/sections/SignatureFood.jsx'
import CateringSection from '../components/sections/CateringSection.jsx'
import RestaurantExperience from '../components/sections/RestaurantExperience.jsx'
import VisitUs from '../components/sections/VisitUs.jsx'

function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <FoodIntroduction />
        <SignatureFood />
        <CateringSection />
        <RestaurantExperience />
        <VisitUs />
      </main>
      <Footer />
    </>
  )
}

export default Home