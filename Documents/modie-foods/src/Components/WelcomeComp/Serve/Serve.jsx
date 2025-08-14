import React from 'react'
import './serve.css'
import tomatoes from '../../../assets/Tomatoes.jpg';
import strawberries from '../../../assets/Strawberries.jpg';
import apples from '../../../assets/Apples.jpg'

function Serve() {
  return (
    <div className='serve-container'>
      <div className="serve-left">
        <h4 className="serve-title">We Deliever And Serve Delectable Food.</h4>
        <h6 className="serve-caption">What Are The Resturants Closing Hours?</h6>
        <p className='serve-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam vitae labore quia facere nisi esse neque id earum veritatis assumenda praesentium laborum, sint possimus vero quas laboriosam! Voluptates, a harum.</p>
        <div className="serve-line"></div>
        <h5 className="offer-title">Don't Miss This Offer</h5>
        <div className="time-guard">
          <div className="time-card">
            <h4 className="days-num">19</h4>
            <hr className="time-line" />
            <p className='days-text'>DAYS</p>
          </div>

           <div className="time-card">
            <h4 className="days-num">12</h4>
            <hr className="time-line" />
            <p className='days-text'>HRS</p>
          </div>

           <div className="time-card">
            <h4 className="days-num">09</h4>
            <hr className="time-line" />
            <p className='days-text'>MINS</p>
          </div>

           <div className="time-card">
            <h4 className="days-num">52</h4>
            <hr className='time-line' />
            <p className='days-text'>SECS</p>
            
          </div>
        </div>
        <div className="order-button">
          <button className="order-btn">Order Now</button>
        </div>
      </div>
      <div className="serve-right">
        <div className="fruit-card">
          <div className="fruit-image">
            <img src={tomatoes} alt="" className='fruit-img' />
          </div>
          <div className="fruit-content">
                    <p className='fruit-stars'>⭐⭐⭐⭐⭐</p>
                    <h6 className="fruit-title">Organic Tomato Vegetable</h6>
                    <p className="fruit-status"><span className='fruit-stock'>IN STOCK</span></p>
                    <p className="discount">40% DISCOUNT</p>
                <div className="price-wrapper">
                    <span className='old-price'>#4,000</span>
                    <span className='new-price'>#2,500</span>
                </div>
          </div>
          
        </div>

        <div className="fruit-card">
            <div className="fruit-image">
                <img src={strawberries} alt="" className='fruit-img' />
            </div>
            <div className="fruit-content">
                    <p className='fruit-stars'>⭐⭐⭐⭐⭐</p>
                    <h6 className="fruit-title">Fresh Forest Berries</h6>
                    <p className="fruit-status"><span className='fruit-stock'>IN STOCK</span></p>
                    <p className="discount">40% DISCOUNT</p>
                <div className="price-wrapper">
                    <span className='old-price'>#5,000</span>
                    <span className='new-price'>#4,000</span>
                </div>
            
            </div>
        </div>

        <div className="fruit-card">
            <div className="fruit-image">
                <img src={apples} alt="" className='fruit-img' />
            </div>
            <div className="fruit-content">
                    <p className='fruit-stars'>⭐⭐⭐⭐⭐</p>
                    <h6 className="fruit-title">Apple</h6>
                    <p className="fruit-status"><span className='fruit-stock'>IN STOCK</span></p>
                    <p className="discount">25% DISCOUNT</p>
                <div className="price-wrapper">
                    <span className='old-price'>#8,000</span>
                    <span className='new-price'>#5,000</span>
                </div>
            </div>
        </div>


      </div>
      
    </div>
  )
}

export default Serve
