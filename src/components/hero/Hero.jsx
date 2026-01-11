import React from 'react'
import './Hero.css'
import heroImg from '../hero/images/hero-img.png'
import marquee1 from '../hero/images/marquee1.png'

const Hero = () => {
  return (
    <div className='hero'>
      <div className='container'>
        <div className='hero-container'>
          <div className='hero-box'>
            <ul className='hero-list'>
              <li className='hero-item'>
                <p className='hero-text1'>Next generation platform</p>
              <h1>Artificial intelligence & Cyber security</h1>
              <p className='hero-text'>Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups.</p>
              <button className='hero-btn'>Get Started</button>
              <button className='hero-btn1'>▶️Watch Video</button>
              </li>
            </ul>
          </div>
          <img src={heroImg} alt="" />
        </div>

                <div className="marquee-wrapper">
          <div className="container">
            <div className="marquee">
              <div className="marquee-track">
                <img src={marquee1} alt="" />
                <img src={marquee1} alt="" />
                <img src={marquee1} alt="" />
                <img src={marquee1} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
