import React from 'react'
import './navBar.css'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
   <nav className='navbar'>
    <div className="navbar-left">
        <i className="bi bi-cup-hot"></i>
        <Link to= '/'>
           <a href="#" className= "title">
             <span className='coffee'>MODIE'S FOOD</span>
           </a>
        </Link>

    </div>
    <div className="navbar-center">
        <ul className='center-list'>
            <li className='center-item'>
                <Link to = '/'>
                   <a href="#"className='href-link'>Home</a>
                </Link>
            </li>
            <li className='center-item'>
                <Link to = '/recipes'>
                   <a href="#"className='href-link'>Recipies</a>
                </Link>
            </li>
            <li className='center-item'>
                <Link to = '/lifestyle'>
                   <a href="#" className='href-link'>Healthy Lifestyle</a>
                </Link>
            </li>
            <li className='center-item'>
                <Link to = ''>
                   <a href=""className='href-link'>About Us</a>
                </Link>
            </li>

        </ul>
    </div>
    <div className="navbar-right">
            <ul className="right-list">
                <li className="right-item">
                    <button className="search-button">
                        <i className="bi bi-search"></i>
                    </button>
                </li>
                <li className="right-item">
                    <Link to=''>
                        <a href="" className="href-right"><i className="bi bi-bag-dash"></i></a>
                    </Link>
                </li>
                <li className="right-item">
                    <Link to=''>
                        <a href="" className="href-right"><i className="bi bi-person"></i></a>
                    </Link>
                </li>
                <li className="right-item">
                    <Link to=''>
                        <a href="" className="href-right">Login or Register</a>
                    </Link>
                </li>
            </ul>            
        </div>
   </nav>
  )
}

export default Navbar
