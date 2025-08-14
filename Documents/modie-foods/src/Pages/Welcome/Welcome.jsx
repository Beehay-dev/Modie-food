import HeroSection from '../../Components/WelcomeComp/HeroSection/HeroSection'
import './welcome.css'
import Serve from '../../Components/WelcomeComp/Serve/Serve'
import Amazing from '../../Components/WelcomeComp/Amazing/Amazing'
import Footer from '../../Components/WelcomeComp/Footer/Footer'

function Welcome() {
  return (
    <div className='welcome-container'>
        <div className="hero-control">
            <HeroSection/>
        </div>
         <div className="serve-control">
          <Serve/>
        </div>
        <div className="amazing-control">
          <Amazing/>
        </div>
        <div className="footer-control">
          <Footer/>
        </div>
      
    </div>
  )
}

export default Welcome
