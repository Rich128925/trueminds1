import React from 'react'
import './Header.css'
import {assets} from '../../assets/assets'

const Header = () => {
  return (
    <header className="header">
      <div className="overlay">
        <h2>The Heart of Nigerian Home Cooking</h2>
        <p>Handcrafted with passion, delivered with care.</p>
        <button className="btn">Discover what's new</button>
      </div>

      {/* SEARCH BAR */}
      <div className="search-container">
        <img src={assets.search_icon} width='16px' alt="" />
        <input
          type="text"
          placeholder="What are you craving for today?"
        />
      </div>
    </header>
  )
}

export default Header
