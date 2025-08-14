import React from 'react'
import Navbar from '../../WelcomeComp/Navbar/Navbar'
import cooking from '../../../assets/Cooking.jpg'
import ChoppingOnion from '../../../assets/ChoppingOnion.jpg'
import CookingVeggie from '../../../assets/CookingVeggie.jpg'
import './lifeStyleHero.css'


function LifestyleHero() {
  return (
    <div className='lifestyle-container'>
      <div className="nav-control2">
            <Navbar/>
        </div>
        <div className="healthy-container">
          <div className="healthy-text">
            <h2 className='healthy-h2'>
              Healthy Lifestyle
            </h2>
            <p className='healthy-p'>
              A healthy food lifestyle is not a short-term diet but a lifelone commitment to better choices for <br /> physical,mental and emotional well-being.
            </p>
          </div>

          <div className="image-part">

              <div className="picture-card">
                <div className="picture-image">
                  <img src={cooking} alt="" className='picture-img' />
                </div>
                <div className="picture-content">
                  <p className="p1">HEALTHY HABITS</p>
                  <h4 className="h4-text">20 Foods Roto-Rooster Wishes You'd Stop <br /> Putting Down Yor Sink</h4>
                  <div className="flex-card">
                    <p className="date">April 22,2025</p>
                    <p className="comment">0 Comments</p>
                  </div>
                </div>
              </div>

              <div className="picture-card">
                <div className="picture-image">
                  <img src={ChoppingOnion} alt="" className='picture-img' />
                </div>
                <div className="picture-content">
                  <p className="p1">HEALTHY HABITS</p>
                  <h4 className="h4-text">The Suprising Reason Onions Makes You Cry <br /> Plus Tips to Reduce Tears</h4>
                  <div className="flex-card">
                    <p className="date">April 22,2025</p>
                    <p className="comment">5 Comments</p>
                  </div>
                </div>
              </div>

              <div className="picture-card">
                <div className="picture-image">
                  <img src={CookingVeggie} alt="" className='picture-img' />
                </div>
                <div className="picture-content">
                  <p className="p1">HEALTHY HABITS</p>
                  <h4 className="h4-text">The best time to eat dinner for insulin resistance, <br /> according to experts</h4>
                  <div className="flex-card">
                    <p className="date">April 22,2025</p>
                    <p className="comment">12 Comments</p>
                  </div>
                </div>
              </div>
          </div>
        </div>

        <div className="second-div">
          <div className="second-cards">
              <div className="cards-1">
                <div className="cards-content">
                  <span className="logo-1"><i class="bi bi-bus-front"></i></span>
                  <h4 className='subtext'>Free Shipping</h4>
                  <p className='text'> Free shipping for all Nigerian order <br /> and order above ₦100,000</p>
                </div>
              </div>

              <div className="cards-2">
                <div className="cards-content">
                  <span className="logo-2"><i class="bi bi-lightning-charge-fill"></i></span>
                  <h4 className='subtext'>24x7 Support</h4>
                  <p className='text'> Contact us 24 hours daily,<br /> 7 days a week</p>
                </div>
              </div>

              <div className="cards-3">
                <div className="cards-content">
                  <span className="logo-3"><i class="bi bi-arrow-counterclockwise"></i></span>
                  <h4 className='subtext'>30 Days Return</h4>
                  <p className='text'> Simply return it within 30days <br /> for an exchange</p>
                </div>
              </div>

              <div className="cards-4">
                <div className="cards-content">
                  <span className="logo-4"><i class="bi bi-wallet-fill"></i></span>
                  <h4 className='subtext'>Payment Secure</h4>
                  <p className='text'> Your payment is 100% safe</p>
                </div>
              </div>

          </div>

          
          

        </div>
    </div>
  )
}

export default LifestyleHero
