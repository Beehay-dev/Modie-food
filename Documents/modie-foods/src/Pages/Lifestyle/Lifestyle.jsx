import React from 'react'
import './lifestyle.css'
import Footer from '../../Components/WelcomeComp/Footer/Footer'
import LifestyleHero from '../../Components/LifestyleComp/LifestyleHero/LifestyleHero'

function Lifestyle() {
  return (
    <div className='lifestyle-container'>

        <div className="lifestyle-hero-control">
            <LifestyleHero/>
        </div>
        
        <div className="footer-control">
            <Footer/>
        </div>
        

    </div>

    
  )
}

export default Lifestyle
