import Navbar from '../../WelcomeComp/Navbar/Navbar';
import './recipeHero.css';
import macroni from '../../../assets/macroni.jpg';
import white_rice from '../../../assets/white-rice.jpg';
import sushi from '../../../assets/sushi.jpg';
import salmon from '../../../assets/salmon.jpg';
import salmon2 from '../../../assets/salmon2.jpg';
import jollof_rice from '../../../assets/jollof-rice.jpg';
import classy_jollof from '../../../assets/classy-jollof.jpg';
import prawns from '../../../assets/prawns.jpg';


function RecipeHero() {
  return (
    <div className='recipe-hero-container'>
        <div className="nav-control2">
            <Navbar/>
        </div>
        

        <div className='menu-container'>
            <div class="menu-head">
                <h5 class="menu-caption">
                    <span class="span-caption">
                        <i className="bi bi-cake2"></i> FOODS MENUS <i className="bi bi-cake2"></i>
                        
                    </span>
                </h5>

                <h2 class="menu-title">Choose Your Best Menus</h2>

                <div class="amenities">
                    <h5 class="amenity-item"><i className="bi bi-cake2"></i> Recommend   |</h5>
                    <h5 class="amenity-item"><i className="bi bi-cake2"></i> Breakfast</h5>
                    <h5 class="amenity-item"><i className="bi bi-cake2"></i> Lunch</h5>
                    <h5 class="amenity-item"><i className="bi bi-cake2"></i> Dinner</h5>
                </div>
            </div>

            <div class="menu-list">
              <div className="foodcard-1">
                <div class="food-card">
                    <div class="food-image">
                        <img src={macroni} alt="" className='food-img'/>
                    </div>
                  <div class="food-content">
                        <p class="food-stars">⭐⭐⭐⭐⭐</p>
                        <h6>Macroni</h6>
                        <p class="price">8,000</p>
                  </div>   
                </div> 

                <div class="food-card">
                    <div class="food-image">
                        <img src={white_rice} alt="" className='food-img'/>
                    </div>
                  <div class="food-content">
                        <p class="food-stars">⭐⭐⭐⭐⭐</p>
                        <h6>white-rice</h6>
                        <p class="price">8,000</p>
                  </div>   
                </div> 

                <div class="food-card">
                    <div class="food-image">
                        <img src={sushi} alt="" className='food-img'/>
                    </div>
                  <div class="food-content">
                        <p class="food-stars">⭐⭐⭐⭐⭐</p>
                        <h6>Sushi</h6>
                        <p class="price">30,000</p>
                  </div>   
                </div> 

                <div class="food-card">
                    <div class="food-image">
                        <img src={salmon} alt="" className='food-img'/>
                    </div>
                  <div class="food-content">
                        <p class="food-stars">⭐⭐⭐⭐⭐</p>
                        <h6>salmon</h6>
                        <p class="price">15,000</p>
                  </div>   
                </div>
              </div>

              <div className="foodcard-2">  
 
                <div class="food-card">
                    <div class="food-image">
                        <img src={salmon2} alt="" className='food-img'/>
                    </div>
                  <div class="food-content">
                        <p class="food-stars">⭐⭐⭐⭐⭐</p>
                        <h6>salmon2</h6>
                        <p class="price">50,000</p>
                  </div>   
                </div>

                <div class="food-card">
                    <div class="food-image">
                        <img src={jollof_rice} alt="" className='food-img'/>
                    </div>
                  <div class="food-content">
                        <p class="food-stars">⭐⭐⭐⭐⭐</p>
                        <h6>jollof-rice</h6>
                        <p class="price">10,000</p>
                  </div>   
                </div> 

                <div class="food-card">
                    <div class="food-image">
                        <img src={classy_jollof} alt="" className='food-img'/>
                    </div>
                  <div class="food-content">
                        <p class="food-stars">⭐⭐⭐⭐⭐</p>
                        <h6>classy-jollof</h6>
                        <p class="price">12,000</p>
                  </div>   
                </div> 

                <div class="food-card">
                    <div class="food-image">
                        <img src={prawns} alt="" className='food-img'/>
                    </div>
                  <div class="food-content">
                        <p class="food-stars">⭐⭐⭐⭐⭐</p>
                        <h6>prawns</h6>
                        <p class="price">8,000</p>
                  </div>   
                </div> 
              </div>    
            </div>
        </div>

    </div>
  )
}

export default RecipeHero