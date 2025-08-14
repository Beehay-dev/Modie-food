import Navbar from '../Navbar/Navbar'
import './heroSection.css'
import veggieOne from '../../../assets/veggie1.jpg'
import veggieTwo from '../../../assets/veggie2.jpg'
import profile1 from '../../../assets/profile1.jpg'
import profile2 from '../../../assets/profile2.jpg'
import profile3 from '../../../assets/profile3.jpg'

function HeroSection() {
  return (
     <div className="hero-container">
        <div className="heroImage">
            <img src={veggieTwo} alt="image for veggie2" className="heroImg"/>
        </div>

        {/* <div className="nav-control">
            <Navbar/>
        </div> */}

        <div className="overall-hero-div">
            <div className="left-text">
                <h2 className="fresh-title">
                    <span className="fresh-span">FRESH FOOD</span> WITH GREAT TASTE
                </h2>
                <p className="fresh-text">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugiat delectus, minus culpa at earum eaque expedita molestias quibusdam, ipsam recusandae sunt distinctio odio totam nulla non nesciunt sed error officiis!</p>
                <div className="fresh-button">
                    <button className="fresh-btn1">Shop Now</button>
                    <button className="fresh-btn2">Order Food</button>
                </div>
                <div className="fresh-profiles">
                    <img src={profile1} alt="" className="freshPro"/>
                    <img src={profile2} alt="" className="freshPro"/>
                    <img src={profile3} alt="" className="freshPro"/>
                </div>

                <p className="happy">30K+ Happy Customers</p>
                <p className="ratings">4.8 ⭐⭐⭐⭐⭐</p>
            </div>

            <div className="right-Image">
                <img src={veggieOne} alt="" className="right-Img"/>
            </div>
        </div>
    </div>
  )
}

export default HeroSection
