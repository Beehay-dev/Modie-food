import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Welcome from './Pages/Welcome/Welcome'
import Recipe from './Pages/Recipes/Recipe'
import Lifestyle from './Pages/Lifestyle/Lifestyle'


// import UseRef from './Pages/useRef/UseRef'


function App() {

  return (
    // <>
    // <UseRef/>
      <Router>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/recipes" element={<Recipe />} />
          <Route path="/lifestyle" element={<Lifestyle />} />
          {/* <Route path="/about" element={<About />} /> */}
          {/* <Route path="/contact" element={<Contact />} />  */}
        </Routes>
      </Router>
    // </>
  )
}

export default App