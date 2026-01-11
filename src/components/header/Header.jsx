import React from 'react';
import './Header.css';
import logo from '../header/images/logo.png';

const Header = () => {
  return (
    <header className='header'>
      <div className='container'>
        <div className='header-container'>
            <img src={logo} alt="Artificial Intelligence" className="logo" />
          <div className='header-box'>
            <ul className="header-list">
                <li className="header-item"><a className="header-link" href="#">Shop</a></li>
                <li className="header-item"><a className="header-link" href="#">Membership</a></li>
                <li className="header-item"><a className="header-link" href="#">Our Story</a></li>
                <li className="header-item"><a className="header-link" href="#">Blog</a></li>
                <li className="header-item"><a className="header-link" href="#">Contact</a></li>
            </ul>
          </div>
          <button className="header-btn">Get Started</button>
        </div>
      </div>
    </header>
  )
}

export default Header