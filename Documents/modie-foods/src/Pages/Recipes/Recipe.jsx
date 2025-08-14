import RecipeHero from '../../Components/RecipeComp/RecipeHero/RecipeHero'
import Footer from '../../Components/WelcomeComp/Footer/Footer'
import './recipe.css'

function Recipe() {
  return (
    <div className="recipe-container">
        <div className="recipe-hero">
            <RecipeHero/>
        </div>
        <div className="footer-control">
          <Footer/>
        </div>
      
    </div>
  )
}

export default Recipe
