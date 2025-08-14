import './amazing.css'
import chef from '../../../assets/Chef.jpg'

function Amazing() {
  return (
    <div className='amazing-container'>
        <div class="amazing-image">
            <img src={chef} alt="chef" class="amazing-img"/>

        </div>

        <div class="amazing-right">
            <div class="amazing-text">
                <h5 class="learn-title"><span class="learn-span">Learn About King's Food</span></h5>
                <h2 class="amazing-title">Amazing & Quality Food For <br /> Your Good Health</h2>
                <p class="amazing-para">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam alias consequuntur laudantium voluptatem magni aperiam aliquam in a cupiditate quia temporibus, enim dicta fuga autem! Labore dolore nisi suscipit ut!</p>
                <div class="amazing-button">
                    <button class="amazing-btn1">Explore Us</button>
                    <button class="amazing-btn2">Popular Menu</button>                    
                </div>
            </div>

            <div class="amazing-bottom">
                <div class="amazing-best">
                    <span class="cake-span"><i class="bi bi-cake2"></i></span>
                    <h5 class="best-title">Best Quality Food</h5>
                    <p class="best-text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus, eveniet!</p>
                </div>

                <div class="amazing-best">
                    <span class="cake-span"><i class="bi bi-cake2"></i></span>
                    <h5 class="best-title">Experience Chefs</h5>
                    <p class="best-text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus, eveniet!</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Amazing